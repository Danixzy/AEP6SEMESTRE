import PropTypes from 'prop-types';
import { Droppable } from 'react-beautiful-dnd';
import TaskCard from './TaskCard';
import TaskComposer from './TaskComposer';

const KanbanColumn = ({ columnId, title, tasks, onCreateTask, onEditTask, onDeleteTask }) => (
  <div className="flex w-full flex-col gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-4 shadow">
    <div className="flex items-center justify-between">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-300">{title}</h3>
      <span className="text-xs text-slate-500">{tasks.length}</span>
    </div>

    <TaskComposer columnId={columnId} onCreate={onCreateTask} />

    <Droppable droppableId={columnId}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.droppableProps}
          className={`flex flex-1 flex-col gap-3 rounded-lg border border-dashed border-slate-800 bg-slate-900/40 p-2 transition ${
            snapshot.isDraggingOver ? 'border-primary/60 bg-slate-900/70' : ''
          }`}
        >
          {tasks.map((task, index) => (
            <TaskCard key={task._id} task={task} index={index} onEdit={onEditTask} onDelete={onDeleteTask} />
          ))}
          {provided.placeholder}
        </div>
      )}
    </Droppable>
  </div>
);

KanbanColumn.propTypes = {
  columnId: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  tasks: PropTypes.arrayOf(PropTypes.object).isRequired,
  onCreateTask: PropTypes.func.isRequired,
  onEditTask: PropTypes.func.isRequired,
  onDeleteTask: PropTypes.func.isRequired,
};

export default KanbanColumn;
