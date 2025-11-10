import PropTypes from 'prop-types';
import { DragDropContext } from 'react-beautiful-dnd';
import KanbanColumn from './KanbanColumn';

const KanbanBoard = ({
  project,
  columns,
  tasksByColumn,
  onCreateTask,
  onEditTask,
  onDeleteTask,
  onDragEnd,
}) => (
  <div className="space-y-6">
    <header className="rounded-xl border border-slate-800 bg-slate-950/60 p-6">
      <h1 className="text-2xl font-semibold text-slate-100">{project.name}</h1>
      {project.description && <p className="mt-2 text-sm text-slate-400">{project.description}</p>}
      <p className="mt-4 text-xs uppercase tracking-wide text-slate-500">
        Colunas ativas: {columns.join(' • ')}
      </p>
    </header>

    <DragDropContext onDragEnd={onDragEnd}>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {columns.map((column) => (
          <KanbanColumn
            key={column}
            columnId={column}
            title={column}
            tasks={tasksByColumn[column] || []}
            onCreateTask={onCreateTask}
            onEditTask={onEditTask}
            onDeleteTask={onDeleteTask}
          />
        ))}
      </div>
    </DragDropContext>
  </div>
);

KanbanBoard.propTypes = {
  project: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    description: PropTypes.string,
  }).isRequired,
  columns: PropTypes.arrayOf(PropTypes.string).isRequired,
  tasksByColumn: PropTypes.objectOf(PropTypes.arrayOf(PropTypes.object)).isRequired,
  onCreateTask: PropTypes.func.isRequired,
  onEditTask: PropTypes.func.isRequired,
  onDeleteTask: PropTypes.func.isRequired,
  onDragEnd: PropTypes.func.isRequired,
};

export default KanbanBoard;
