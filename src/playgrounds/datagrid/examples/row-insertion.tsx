import { useOwpTranslation } from '@owp/components/hooks';
import './styles.css';
import { Button } from '@mui/material';
import { OwpDataGrid } from '@owp/datagrid';
import { useDataGridApi } from '@owp/datagrid/hooks';
import { useState } from 'react';
import { PreviewActions } from '../../../shared/ui/PreviewActions';
import { seedTask } from '../model/data';
import type { Task, TaskGridProps } from '../types';
import { taskRowInsertionConfiguration } from './configs/taskRowInsertion';

import type {
  OwpDataGridAddRowOptions,
  OwpDataGridRowId,
  OwpDataGridRowPlacement,
} from '@owp/datagrid/types';

export { taskRowInsertionConfiguration as gridConfiguration } from './configs/taskRowInsertion';

export function RowInsertionGrid(props: TaskGridProps = {}) {
  const { t } = useOwpTranslation();
  const ownApi = useDataGridApi<Task>();
  const { api: suppliedApi, callbacks, ...gridProps } = props;
  const gridApi = suppliedApi ?? ownApi;
  const { onAction } = callbacks ?? {};
  const [selection, setSelection] = useState<readonly OwpDataGridRowId[]>([]);
  const selected = gridProps.rowSelectionModel ?? selection;
  const targetId = selected[0];

  const publish = (api: string, value: unknown) => {
    onAction?.(api, value);
  };
  const handleAddRow = (
    label: string,
    placement?: OwpDataGridRowPlacement,
    options?: OwpDataGridAddRowOptions,
  ) => {
    const row = { ...seedTask, id: crypto.randomUUID(), task: t(label) };
    publish('addRow', {
      success: placement ? gridApi.addRow(row, placement, options) : gridApi.addRow(row),
      rowId: row.id,
      placement,
      options,
    });
  };
  const handleAddBesideTarget = (position: 'before' | 'after', label: string) => {
    if (targetId !== undefined) handleAddRow(label, { position, targetRowId: targetId });
  };
  return (
    <div
      className="example-with-controls"
      style={{ height: props.height ?? taskRowInsertionConfiguration.height }}
    >
      <PreviewActions>
        <div className="example-controls">
          <Button onClick={() => handleAddRow('기본 위치에 추가')}>{t('기본 위치에 추가')}</Button>
          <Button onClick={() => handleAddRow('상단에 추가', { position: 'root-first' })}>
            {t('상단에 추가')}
          </Button>
          <Button onClick={() => handleAddRow('하단에 추가', { position: 'root-last' })}>
            {t('하단에 추가')}
          </Button>
          <Button
            disabled={selected.length !== 1}
            onClick={() => handleAddBesideTarget('before', '선택 행 이전에 추가')}
          >
            {t('선택 행 이전에 추가')}
          </Button>
          <Button
            disabled={selected.length !== 1}
            onClick={() => handleAddBesideTarget('after', '선택 행 다음에 추가')}
          >
            {t('선택 행 다음에 추가')}
          </Button>
          <Button
            onClick={() =>
              handleAddRow('스크롤 없이 추가', { position: 'root-last' }, { scrollOnAdd: false })
            }
          >
            {t('스크롤 없이 추가')}
          </Button>
          <Button
            disabled={selected.length !== 1}
            onClick={() =>
              targetId !== undefined &&
              publish('moveRow', gridApi.moveRow(targetId, { position: 'root-first' }))
            }
          >
            {t('단일 행 맨 위로')}
          </Button>
          <Button
            disabled={selected.length === 0}
            onClick={() =>
              publish('moveRows', gridApi.moveRows(selected, { position: 'root-last' }))
            }
          >
            {t('선택 행 맨 아래로')}
          </Button>
          <Button onClick={() => publish('getChanges', gridApi.getChanges())}>
            {t('변경 목록 조회')}
          </Button>
          <Button
            onClick={() => {
              const accepted = gridApi.acceptChanges();
              publish('acceptChanges', { accepted, changes: gridApi.getChanges() });
            }}
          >
            {t('변경 확정')}
          </Button>
          <Button
            onClick={() => {
              gridApi.resetChanges();
              publish('resetChanges', gridApi.getChanges());
            }}
          >
            {t('변경 초기화')}
          </Button>
        </div>
      </PreviewActions>
      <div className="example-guidance">
        <p>
          {t(
            '위치를 지정하면 새 행의 정렬·필터 적용 위치로 이동합니다. 위치를 생략하면 끝에 추가하고 현재 화면을 유지합니다. 계획 열을 정렬하거나 작업 필터에 설계를 입력한 뒤 비교해 주세요.',
          )}
        </p>
        <p>
          {t(
            '행을 추가한 뒤 기존 행을 옮기고 변경 목록을 확인해 보세요. 변경 확정은 현재 상태를 기준으로 삼고, 변경 초기화는 마지막으로 확정한 상태로 돌아갑니다.',
          )}
        </p>
      </div>
      <div className="example-grid">
        <OwpDataGrid
          api={gridApi}
          rows={taskRowInsertionConfiguration.rows}
          columns={taskRowInsertionConfiguration.columns}
          getRowId={taskRowInsertionConfiguration.getRowId}
          rowSelectionMode={taskRowInsertionConfiguration.rowSelectionMode}
          height="100%"
          rowDeletion={taskRowInsertionConfiguration.rowDeletion}
          layout={taskRowInsertionConfiguration.layout}
          rowReordering={taskRowInsertionConfiguration.rowReordering}
          {...gridProps}
          rowSelectionModel={selected}
          onRowSelectionModelChange={(next) => {
            setSelection(next);
            gridProps.onRowSelectionModelChange?.(next);
          }}
        />
      </div>
    </div>
  );
}
