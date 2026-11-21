import links from '../data/links.generated.json';

export type ApiLink = {
  readonly id: string;
  readonly label: string;
  readonly packageId: string;
};

const references: Readonly<Record<string, readonly ApiLink[]>> = links;

export function exampleApiLinks(
  packageId: string,
  exampleId: string,
  catalogApi: readonly string[] = [],
): readonly ApiLink[] {
  const links = (references[`${packageId}/${exampleId}`] ?? []).filter(
    (reference) => !reference.id.split('.').at(-1)?.startsWith('aria-'),
  );
  const ids = new Set(links.map((link) => link.id));
  for (const id of catalogApi) {
    const match = /^@owp\/([\w-]+):([\w.]+)$/.exec(id);
    if (!match?.[1] || !match[2] || ids.has(id)) continue;
    links.push({ id, packageId: match[1], label: match[2] });
    ids.add(id);
  }
  return links;
}

export function apiHref(packageId: string, symbol?: string): string {
  const query = new URLSearchParams({ package: packageId, view: 'api' });
  if (symbol) query.set('symbol', symbol);
  return `?${query}`;
}
