import { expect, it } from 'vitest';
import { recordsById } from './fixtures/api-knowledge';
import { exampleApiLinks } from '../src/features/api/model/links';

it('접근성 prop은 API에서 유지하고 예제 하단에서만 생략한다', () => {
  expect(recordsById.has('@owp/datagrid:OwpDataGridProps.aria-label')).toBe(true);
  const links = exampleApiLinks('datagrid', 'overview');
  expect(links.some((link) => link.id === '@owp/datagrid:OwpDataGridProps.rows')).toBe(true);
  expect(links.some((link) => link.id.endsWith('.aria-label'))).toBe(false);
});

it('행 추가 옵션의 공개 타입을 카탈로그에서 연결하고 기존 메서드 링크는 한 번만 표시한다', () => {
  const method = '@owp/datagrid:OwpDataGridApi.addRow';
  const options = '@owp/datagrid:OwpDataGridAddRowOptions';
  const links = exampleApiLinks('datagrid', 'row-insertion', [method, options]);
  expect(links.filter((link) => link.id === method)).toHaveLength(1);
  expect(links).toContainEqual({
    id: options,
    label: 'OwpDataGridAddRowOptions',
    packageId: 'datagrid',
  });
});
