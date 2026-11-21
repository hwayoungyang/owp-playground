import type { OwpDataGridProps } from '@owp/datagrid/types';
import { getRowId, initialTasks } from '../../model/data';
import type { Task } from '../../types';
import { editableTaskColumns } from './taskList';

export const taskRowInsertionConfiguration = {
  rows: initialTasks,
  columns: editableTaskColumns,
  getRowId,
  rowSelectionMode: 'multiple',
  height: 420,
  rowDeletion: true,
  rowReordering: { dragMode: 'selected' },
  layout: { filterRow: true, rowPanel: { allowAddedRowSelection: true } },
} satisfies OwpDataGridProps<Task, Task>;
