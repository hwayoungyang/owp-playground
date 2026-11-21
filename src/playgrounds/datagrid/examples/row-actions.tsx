import { useOwpTranslation } from '@owp/components/hooks';
import './styles.css';
import { FormControlLabel, Switch } from '@mui/material';
import { OwpDataGrid } from '@owp/datagrid';
import { useDataGridApi } from '@owp/datagrid/hooks';
import type { OwpDataGridRowEditToolbarOptions } from '@owp/datagrid/types';
import { useMemo, useState } from 'react';
import { PreviewActions } from '../../../shared/ui/PreviewActions';
import { seedTask } from '../model/data';
import type { Task, TaskGridProps } from '../types';
import { taskRowActionsConfiguration } from './configs/taskRowActions';

export { taskRowActionsConfiguration as gridConfiguration } from './configs/taskRowActions';

const asyncCreateDelayMs = 600;

export function RowEditingGrid(props: TaskGridProps = {}) {
  const { t } = useOwpTranslation();
  const ownApi = useDataGridApi<Task>();
  const { api: suppliedApi, callbacks, ...gridProps } = props;
  const { onAction } = callbacks ?? {};
  const gridApi = suppliedApi ?? ownApi;
  const [scrollOnAdd, setScrollOnAdd] = useState(true);
  const [asyncCreate, setAsyncCreate] = useState(false);
  const [placeByRow, setPlaceByRow] = useState(false);

  const rowEditToolbar = useMemo<OwpDataGridRowEditToolbarOptions<Task>>(() => {
    const newRow = (): Task => ({
      ...seedTask,
      id: `new-${crypto.getRandomValues(new Uint32Array(4)).join('-')}`,
      task: t('새 작업'),
      active: !asyncCreate,
    });
    return {
      ...taskRowActionsConfiguration.rowEditToolbar,
      createRow: asyncCreate
        ? () =>
            new Promise<Task>((resolve) => setTimeout(() => resolve(newRow()), asyncCreateDelayMs))
        : newRow,
      addPlacement: placeByRow
        ? (row) => (row.active ? { position: 'root-first' } : undefined)
        : { position: 'root-first' },
      scrollOnAdd,
    };
  }, [asyncCreate, placeByRow, scrollOnAdd, t]);

  const layout = useMemo(
    () => ({
      ...gridProps.layout,
      rowPanel: { ...gridProps.layout?.rowPanel, allowAddedRowSelection: true },
    }),
    [gridProps.layout],
  );

  const handleScrollChange = (checked: boolean) => {
    setScrollOnAdd(checked);
    onAction?.('scrollOnAdd', checked);
  };
  const handleAsyncChange = (checked: boolean) => {
    setAsyncCreate(checked);
    onAction?.('asyncCreateRow', checked);
  };

  return (
    <div
      className="example-with-controls"
      style={{ height: props.height ?? taskRowActionsConfiguration.height }}
    >
      <PreviewActions>
        <div className="example-controls">
          <FormControlLabel
            control={
              <Switch
                checked={scrollOnAdd}
                onChange={(event) => handleScrollChange(event.target.checked)}
              />
            }
            label={t('추가 시 스크롤')}
          />
          <FormControlLabel
            control={
              <Switch
                checked={asyncCreate}
                onChange={(event) => handleAsyncChange(event.target.checked)}
              />
            }
            label={t('지연 비동기 행 생성')}
          />
          <FormControlLabel
            control={
              <Switch
                checked={placeByRow}
                onChange={(event) => setPlaceByRow(event.target.checked)}
              />
            }
            label={t('행 상태로 추가 위치 결정')}
          />
        </div>
      </PreviewActions>
      <div className="example-guidance">
        <p>
          {t(
            '툴바의 기본 추가 위치는 맨 아래이고 자동 스크롤은 꺼져 있습니다. 이 예제는 맨 위에 추가하고 자동 스크롤을 켭니다. 비동기 생성을 켠 뒤 추가 버튼을 연달아 눌러 한 행만 생기는지 확인해 주세요.',
          )}
        </p>
        {placeByRow && (
          <p>
            {t(
              '배치 함수는 활성 상태인 동기 생성 행을 맨 위에 놓습니다. 비동기 생성 행에는 위치를 반환하지 않아 맨 아래에 추가합니다.',
            )}
          </p>
        )}
      </div>
      <div className="example-grid">
        <OwpDataGrid
          api={gridApi}
          rows={taskRowActionsConfiguration.rows}
          columns={taskRowActionsConfiguration.columns}
          getRowId={taskRowActionsConfiguration.getRowId}
          rowSelectionMode={taskRowActionsConfiguration.rowSelectionMode}
          height="100%"
          rowDeletion={taskRowActionsConfiguration.rowDeletion}
          {...gridProps}
          rowEditToolbar={rowEditToolbar}
          layout={layout}
        />
      </div>
    </div>
  );
}
