import { PlaygroundLink } from '../../shared/ui/PlaygroundLink';
import { useOwpTranslation } from '@owp/components/hooks';
import { Alert, Button, TextField } from '@mui/material';
import { CaretDownIcon, CheckIcon } from '@phosphor-icons/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import publicApiIndex from 'virtual:public-api/index';
import { PublicApiWorkspace } from '../public-api/PublicApiWorkspace';
import { ApiDetail } from './ApiDetail';
import { ApiKnowledgeContext } from './ApiKnowledgeContext';
import {
  loadPackageKnowledge,
  selectApiRecord,
  type ApiDataset,
  type ApiRecord,
} from './model/knowledge';
import { apiHref } from './model/links';
import { matchesApiQueryWords, normalizeApiQuery } from './model/search';
import './styles.css';
import { WorkspaceLoading } from '../../shared/ui/WorkspaceLoading';

const kinds = [
  ['property', 'Props'],
  ['event', 'Events'],
  ['method', 'Methods'],
  ['component', 'Components'],
  ['function', 'Utilities'],
  ['constant', 'Constants'],
  ['type', 'Types'],
  ['guide', 'Guides'],
] as const;
const pageSize = 40;
const emptyRecords: readonly ApiRecord[] = [];

type LoadingState =
  | { readonly status: 'loading'; readonly packageId: string }
  | { readonly status: 'error'; readonly packageId: string }
  | {
      readonly status: 'ready';
      readonly packageId: string;
      readonly dataset: ApiDataset;
      readonly focus: boolean;
    };

export function ApiReference({
  packageId,
  symbol,
}: {
  readonly packageId: string;
  readonly symbol: string | null;
}) {
  const { t } = useOwpTranslation();
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState('property');
  const [page, setPage] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const retryPackage = useRef<string | null>(null);
  const retryButton = useRef<HTMLButtonElement>(null);
  const [loading, setLoading] = useState<LoadingState>({ status: 'loading', packageId });
  useEffect(() => {
    let active = true;
    if (retryPackage.current !== packageId) retryPackage.current = null;
    setLoading({ status: 'loading', packageId });
    void loadPackageKnowledge(packageId).then(
      (dataset) => {
        if (!active) return;
        const focus = retryPackage.current === packageId;
        retryPackage.current = null;
        setLoading({ status: 'ready', packageId, dataset, focus });
      },
      () => {
        if (active) setLoading({ status: 'error', packageId });
      },
    );
    return () => {
      active = false;
    };
  }, [packageId, attempt]);
  const dataset =
    loading.packageId === packageId && loading.status === 'ready' ? loading.dataset : undefined;
  const failed = loading.packageId === packageId && loading.status === 'error';
  useEffect(() => {
    if (!failed || retryPackage.current !== packageId) return;
    retryButton.current?.focus();
    retryPackage.current = null;
  }, [failed, packageId]);
  const records = dataset?.records ?? emptyRecords;
  const selected = dataset ? selectApiRecord(dataset, symbol) : undefined;
  const words = useMemo(() => normalizeApiQuery(query), [query]);
  const filtered = useMemo(() => {
    if (!kind && words.length === 0) return records;
    return records.filter(
      (record) => (!kind || record.kind === kind) && matchesApiQueryWords(record, words),
    );
  }, [records, words, kind]);
  const lastPage = Math.max(0, Math.ceil(filtered.length / pageSize) - 1);
  const activePage = Math.min(page, lastPage);
  const shown = filtered.slice(activePage * pageSize, (activePage + 1) * pageSize);
  const installedPackage = publicApiIndex.find((entry) => entry.id === packageId);
  const ownerId = symbol?.includes('.') ? symbol.split('.', 1)[0] : undefined;
  if (
    dataset &&
    !selected &&
    installedPackage &&
    ownerId &&
    installedPackage.entries.some((entry) => entry.id === ownerId)
  ) {
    return <PublicApiWorkspace key={ownerId} packageId={installedPackage.id} symbol={ownerId} />;
  }
  return (
    <section
      className="workspace api-workspace"
      aria-label={t('API 문서')}
      aria-busy={!dataset && !failed}
    >
      <div className="workspace-heading">
        <h1>{t('API 문서')}</h1>
        <p>{t('공개 API의 타입과 동작을 살펴보고 사용 예제를 확인합니다.')}</p>
      </div>
      {!dataset ? (
        failed ? (
          <Alert
            severity="error"
            action={
              <Button
                ref={retryButton}
                color="inherit"
                onClick={() => {
                  retryPackage.current = packageId;
                  setAttempt((value) => value + 1);
                }}
              >
                {t('다시 시도')}
              </Button>
            }
          >
            {t('API 데이터를 불러오지 못했습니다. 다시 시도해 주세요.')}
          </Alert>
        ) : (
          <WorkspaceLoading label="API 데이터를 불러오는 중입니다." />
        )
      ) : (
        <ApiKnowledgeContext value={dataset}>
          <div className="api-layout">
            <details
              className="api-navigation"
              open={
                typeof window === 'undefined' || window.matchMedia('(min-width: 1101px)').matches
              }
            >
              <summary>{t('API 검색·목록')}</summary>
              <div className="api-search-controls">
                <TextField
                  size="small"
                  label={t('API 이름 또는 설명 검색')}
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setPage(0);
                  }}
                />
                <label>
                  {t('항목 유형')}
                  <span className="api-kind-select">
                    <select
                      aria-label={t('항목 유형')}
                      value={kind}
                      onChange={(event) => {
                        setKind(event.target.value);
                        setPage(0);
                      }}
                    >
                      <option value="">{t('전체')}</option>
                      {kinds.map(([value, label]) => (
                        <option key={value} value={value}>
                          {t(label)}
                        </option>
                      ))}
                    </select>
                    <CaretDownIcon className="api-kind-icon" size={14} aria-hidden />
                  </span>
                </label>
              </div>
              <p className="api-result-count" role="status">
                {t('검색 결과 {{count}}개', { count: filtered.length })}
              </p>
              <nav className="api-result-list" aria-label={t('API 항목')}>
                {shown.map((record) => (
                  <PlaygroundLink
                    key={record.id}
                    href={apiHref(packageId, record.id)}
                    aria-current={selected?.id === record.id ? 'page' : undefined}
                  >
                    <span>
                      <code>
                        {record.kind === 'guide' ? record.name : record.path || record.name}
                      </code>
                      <small>{record.owner === 'Guides' ? t('Guides') : record.owner}</small>
                    </span>
                    {selected?.id === record.id && <CheckIcon size={14} aria-hidden />}
                  </PlaygroundLink>
                ))}
                {filtered.length === 0 && <p>{t('일치하는 API 항목 없음')}</p>}
              </nav>
              <div className="api-pagination">
                <Button
                  size="small"
                  disabled={activePage === 0}
                  onClick={() => setPage(activePage - 1)}
                >
                  {t('이전')}
                </Button>
                <span>
                  {activePage + 1} / {lastPage + 1}
                </span>
                <Button
                  size="small"
                  disabled={activePage === lastPage}
                  onClick={() => setPage(activePage + 1)}
                >
                  {t('다음')}
                </Button>
              </div>
            </details>
            {selected ? (
              <ApiDetail
                key={selected.id}
                record={selected}
                focus={Boolean(symbol) || (loading.status === 'ready' && loading.focus)}
              />
            ) : (
              <Alert severity="info">{t('API를 찾을 수 없습니다. 이름으로 검색해 주세요.')}</Alert>
            )}
          </div>
        </ApiKnowledgeContext>
      )}
    </section>
  );
}
