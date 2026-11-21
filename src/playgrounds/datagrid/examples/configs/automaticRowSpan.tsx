import type { OwpDataGridProps } from '@owp/datagrid/types';
import type { OwpDataGridCellRowSpanKeyGetter } from '@owp/datagrid/types';
import type { Task } from '../../types';
import { getRowId, initialTasks } from '../../model/data';
import { taskColumns } from './taskList';

export const automaticRowSpanProjectSpanKey: OwpDataGridCellRowSpanKeyGetter<Task> = ({
  row,
  column,
}) => {
  if (column.id === 'project') return row.project;
  if (column.id === 'owner') return `${row.project}/${row.owner}`;
  return undefined;
};

export const automaticRowSpanConfiguration: OwpDataGridProps<Task, Task> = {
  rows: initialTasks.map((row, index) => ({
    ...row,
    project: index < 4 ? '웹 서비스' : index < 8 ? '모바일 앱' : '업무 시스템',
    owner: index % 4 < 2 ? '김서윤' : '박민재',
  })),
  columns: taskColumns,
  getRowId,
  rowSelectionMode: 'multiple',
  height: 420,
  getCellRowSpanKey: automaticRowSpanProjectSpanKey,
  rowSelectionScope: { type: 'panelRowSpan', columnId: 'project' },
  layout: { filterRow: true },
};
