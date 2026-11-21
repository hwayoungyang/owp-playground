import './styles.css';
import { Button } from '@mui/material';
import { useOwpTranslation } from '@owp/components/hooks';
import { OwpDataGrid } from '@owp/datagrid';
import { useDataGridApi } from '@owp/datagrid/hooks';
import { PreviewActions } from '../../../shared/ui/PreviewActions';
import { seedTask } from '../model/data';
import type { Task, TaskGridProps } from '../types';
import { taskLargeDataConfiguration } from './configs/taskLargeData';

export { taskLargeDataConfiguration as gridConfiguration } from './configs/taskLargeData';

export function LargeDatasetGrid({ api, callbacks, ...gridProps }: TaskGridProps = {}) {
  const { t } = useOwpTranslation();
  const ownApi = useDataGridApi<Task>();
  const gridApi = api ?? ownApi;
  const add = (position: 'root-first' | 'root-last') => {
    gridApi.addRow({ ...seedTask, id: crypto.randomUUID(), task: t('새 작업') }, { position });
  };

  return (
    <div className="example-with-controls" style={{ height: gridProps.height ?? 420 }}>
      <PreviewActions>
        <div className="example-controls">
          <Button disabled={gridProps.loading} onClick={() => add('root-first')}>
            {t('상단에 추가')}
          </Button>
          <Button disabled={gridProps.loading} onClick={() => add('root-last')}>
            {t('하단에 추가')}
          </Button>
          <Button
            disabled={gridProps.loading}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => gridApi.resetChanges()}
          >
            {t('변경 초기화')}
          </Button>
        </div>
      </PreviewActions>
      <div className="example-guidance">
        <p>
          {t(
            '작업 셀을 두 번 눌러 편집하고 Esc로 취소하거나 Enter로 확정해 주세요. 행을 추가한 뒤 변경을 초기화하고, 그리드에서 첫 세로·가로 휠 스크롤을 확인해 주세요.',
          )}
        </p>
      </div>
      <div className="example-grid">
        <OwpDataGrid {...taskLargeDataConfiguration} {...gridProps} api={gridApi} height="100%" />
      </div>
    </div>
  );
}
