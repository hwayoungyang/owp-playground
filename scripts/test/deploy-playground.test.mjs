import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { parseDeployOptions, runDeployment, runCommand } from '../deploy-playground.mjs';

const cli = fileURLToPath(new URL('../deploy-playground.mjs', import.meta.url));
const execute = promisify(execFile);
const build = { files: 4, assets: 2, bytes: 1234 };
const context = { commit: 'a1b2c3d4e5f6', fingerprint: 'stable-inputs', packages: {}, dirty: true };
const uploaded = { archive: '/home/owp-playground/releases/.incoming-example/artifact.tar.gz' };
const staged = { directory: '/home/owp-playground/releases/.incoming-example/content', files: 7 };
const activated = { previous: 'initial', release: '20261020-023000-a1b2c3d4e5f6' };

function scenario(failure) {
  const calls = [];
  const record = (name, value) => async (...args) => {
    calls.push({ name, args });
    if (failure === name) throw new Error(`${name} failed`);
    return value;
  };
  const artifact = { release: '20261020-023000-a1b2c3d4e5f6', sha256: 'a'.repeat(64), bytes: 512, cleanup: record('cleanup') };
  return {
    calls,
    dependencies: {
      interactive: false,
      readPrepared: async () => undefined,
      confirm: record('vpn'),
      checkPort: record('tcp'),
      checkHealth: record('http'),
      connect: async (_config, { run }) => {
        await record('connect')();
        return { run, close: record('disconnect') };
      },
      authenticate: record('ssh'),
      ready: record('ready'),
      run: record('build'),
      validate: record('validate', build),
      context: async () => context,
      pack: record('package', artifact),
      transfer: record('upload', uploaded),
      stage: record('stage', staged),
      activate: record('activate', activated),
      log() {},
    },
  };
}

test('runs a fresh build through staging, atomic activation and HTTP verification', async () => {
  const { calls, dependencies } = scenario();
  const result = await runDeployment({ assumeVpn: true }, dependencies);
  assert.deepEqual(calls.map((call) => call.name), ['vpn', 'tcp', 'http', 'connect', 'ssh', 'ready', 'build', 'validate', 'package', 'upload', 'stage', 'activate', 'cleanup', 'disconnect']);
  assert.deepEqual(calls.find((call) => call.name === 'build').args, ['pnpm', ['build']]);
  assert.deepEqual(calls[0].args, [{ interactive: false, assumeVpn: true }]);
  assert.deepEqual(result, { stage: 'deployed', build, uploaded, staged, activated });
  assert.equal(calls.find((call) => call.name === 'activate').args.at(-1).verifyHealth, true);
  assert.deepEqual(calls.find((call) => call.name === 'package').args, [{
    directory: fileURLToPath(new URL('../../dist', import.meta.url)),
    archiveRoot: fileURLToPath(new URL('../../.playground-versions', import.meta.url)),
    context,
  }]);
});

for (const failure of ['vpn', 'tcp', 'http', 'connect', 'ssh', 'ready', 'build', 'validate', 'package', 'upload', 'stage', 'activate']) {
  test(`stops all subsequent work when ${failure} fails`, async () => {
    const { calls, dependencies } = scenario(failure);
    await assert.rejects(runDeployment({ assumeVpn: true }, dependencies), new RegExp(`${failure} failed`));
    const stages = ['vpn', 'tcp', 'http', 'connect', 'ssh', 'ready', 'build', 'validate', 'package', 'upload', 'stage', 'activate'];
    const expected = stages.slice(0, stages.indexOf(failure) + 1);
    if (['upload', 'stage', 'activate'].includes(failure)) expected.push('cleanup');
    if (stages.indexOf(failure) > stages.indexOf('connect')) expected.push('disconnect');
    assert.deepEqual(calls.map((call) => call.name), expected);
  });
}

test('preflight-only performs authentication without starting the build', async () => {
  const { calls, dependencies } = scenario();
  assert.deepEqual(await runDeployment({ preflightOnly: true }, dependencies), { stage: 'preflight-checked' });
  assert.deepEqual(calls.map((call) => call.name), ['vpn', 'tcp', 'http', 'connect', 'ssh', 'ready', 'disconnect']);
});

test('parses explicit approvals and rejects unsupported options or targets', () => {
  assert.deepEqual(parseDeployOptions(['--assume-vpn', '--preflight-only']), { help: false, assumeVpn: true, preflightOnly: true, preparedOnly: false, dryRun: false });
  assert.equal(parseDeployOptions(['-h']).help, true);
  assert.throws(() => parseDeployOptions(['--skip-build']));
  assert.throws(() => parseDeployOptions(['--host=other-server']));
  assert.throws(() => parseDeployOptions(['/other/path']));
});

test('real CLI help succeeds without networking, SSH authentication or a build', async () => {
  const { stdout } = await execute(process.execPath, [cli, '--help'], { cwd: '/tmp', timeout: 5000 });
  assert.match(stdout, /사용법: pnpm deploy/);
  assert.match(stdout, /current를 원자적으로 전환/);
  assert.match(stdout, /실패하면 이전 current로 자동 복구/);
  assert.doesNotMatch(stdout, /pnpm build 실행 중/);
});

test('a prepared deployment skips build and packaging while retaining activation and cleanup', async () => {
  const { calls, dependencies } = scenario();
  dependencies.readPrepared = async () => ({ artifact: { release: activated.release, sha256: 'a'.repeat(64), bytes: 512, cleanup: async () => calls.push({ name: 'prepared-cleanup' }) }, build });
  const result = await runDeployment({ assumeVpn: true, preparedOnly: true }, dependencies);
  assert.equal(result.stage, 'deployed');
  assert.deepEqual(calls.map((call) => call.name), ['vpn', 'tcp', 'http', 'connect', 'ssh', 'ready', 'upload', 'stage', 'activate', 'disconnect', 'prepared-cleanup']);
});

test('prepared-only misses and local dry-run never access a server or start a build', async () => {
  const { calls, dependencies } = scenario();
  await assert.rejects(runDeployment({ preparedOnly: true }, dependencies), /deploy:prepare/);
  assert.deepEqual(calls, []);
  const artifact = { release: activated.release, cleanup: async () => calls.push({ name: 'prepared-cleanup' }) };
  dependencies.readPrepared = async () => ({ artifact, build });
  assert.equal((await runDeployment({ preparedOnly: true, dryRun: true }, dependencies)).reused, true);
  assert.deepEqual(calls.map((call) => call.name), ['prepared-cleanup']);
});

test('real CLI refuses noninteractive execution without VPN approval', async () => {
  await assert.rejects(execute(process.execPath, [cli], { timeout: 5000 }), (error) => {
    assert.equal(error.code, 1);
    assert.match(error.stderr, /비대화형 실행에는 명시적인 VPN 확인이 필요합니다/);
    assert.doesNotMatch(error.stdout, /SSH 포트 접근: OK|pnpm build 실행 중/);
    return true;
  });
});

test('refuses noninteractive execution before reading stale prepared artifacts', async () => {
  const { calls, dependencies } = scenario();
  dependencies.confirm = async () => { calls.push({ name: 'vpn' }); throw new Error('VPN approval required'); };
  dependencies.readPrepared = async () => { calls.push({ name: 'prepared' }); throw new Error('stale prepared artifact'); };
  await assert.rejects(runDeployment({}, dependencies), /VPN approval required/);
  assert.deepEqual(calls.map((call) => call.name), ['vpn']);
});

test('prepared-only rejects stale local artifacts before VPN confirmation or networking', async () => {
  const { calls, dependencies } = scenario();
  dependencies.readPrepared = async () => { calls.push({ name: 'prepared' }); throw new Error('stale prepared artifact'); };
  await assert.rejects(runDeployment({ preparedOnly: true }, dependencies), /stale prepared artifact/);
  assert.deepEqual(calls.map((call) => call.name), ['prepared']);
});

test('command runner reports failure and a missing executable', async () => {
  await assert.rejects(runCommand(process.execPath, ['-e', 'process.exit(7)']), /실행에 실패했습니다 \(7\)/);
  await assert.rejects(runCommand('/nonexistent/owp-deploy-command', []), /실행을 시작하지 못했습니다/);
});

test('refuses to package a build if its inputs change during the build', async () => {
  const { calls, dependencies } = scenario();
  let reads = 0;
  dependencies.context = async () => ({ ...context, fingerprint: reads++ === 0 ? 'before' : 'after' });
  await assert.rejects(runDeployment({}, dependencies), /빌드·artifact 생성 중/);
  assert.ok(!calls.some((call) => ['package', 'upload'].includes(call.name)));
});

test('cleans the local artifact and refuses upload if inputs change during packaging', async () => {
  const { calls, dependencies } = scenario();
  let reads = 0;
  dependencies.context = async () => ({ ...context, fingerprint: reads++ < 2 ? 'before' : 'after' });
  await assert.rejects(runDeployment({}, dependencies), /빌드·artifact 생성 중/);
  assert.ok(!calls.some((call) => call.name === 'upload'));
  assert.deepEqual(calls.slice(-2).map((call) => call.name), ['cleanup', 'disconnect']);
});

test('all deployment phases use the runner from the single shared connection', async () => {
  const { dependencies } = scenario();
  const run = async () => {};
  dependencies.connect = async () => ({ run, close: async () => {} });
  dependencies.authenticate = async (_config, runner) => assert.equal(runner, run);
  dependencies.ready = async (_config, options) => assert.equal(options.run, run);
  dependencies.transfer = async (_config, _artifact, options) => { assert.equal(options.run, run); return uploaded; };
  dependencies.stage = async (_config, _artifact, _uploaded, options) => { assert.equal(options.run, run); return staged; };
  dependencies.activate = async (_config, _artifact, _uploaded, _staged, options) => { assert.equal(options.run, run); return activated; };
  await runDeployment({}, dependencies);
});

test('command runner captures stdout while leaving native SSH input available', async () => {
  assert.equal(await runCommand(process.execPath, ['-e', 'console.log("ready")'], { capture: true }), 'ready\n');
});

test('command runner aborts a running child during session cancellation', async () => {
  const controller = new AbortController();
  const pending = runCommand(process.execPath, ['-e', 'setInterval(() => {}, 1000)'], { signal: controller.signal });
  controller.abort();
  await assert.rejects(pending, (error) => error.cause?.name === 'AbortError');
});
