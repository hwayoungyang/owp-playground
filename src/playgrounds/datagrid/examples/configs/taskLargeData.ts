import type { Task } from '../../types';
import { createTasks, getRowId } from '../../model/data';
import { editableTaskColumns } from './taskList';
import type { OwpDataGridProps } from '@owp/datagrid/types';

export const taskLargeDataConfiguration: OwpDataGridProps<Task, Task> = {
  rows: createTasks(10000),
  columns: [
    ...editableTaskColumns,
    { id: 'note', field: 'note', header: '비고', minWidth: 320, relWidth: 2, editable: true },
  ],
  rowDeletion: { showDeletedRows: true },
  rowReordering: { dragMode: 'selected' },
  layout: { rowPanel: { allowAddedRowSelection: true } },
  getRowId,
  rowSelectionMode: 'multiple',
  height: 420,
  virtualization: { rowHeight: 36 },
};
