import PropTypes from 'prop-types';
import { Draggable } from 'react-beautiful-dnd';

const formatDueDate = (date) => {
  if (!date) {
    return null;
  }
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }
  return parsed.toLocaleDateString('pt-BR');
};

const TaskCard = ({ task, index, onEdit, onDelete }) => {
  const dueDateLabel = formatDueDate(task.dueDate);

  return (
    <Draggable draggableId={task._id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`group rounded-lg border border-slate-700 bg-slate-900/80 p-3 text-sm text-slate-200 shadow transition ${
            snapshot.isDragging ? 'border-primary/70 bg-slate-900' : ''
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <h4 className="text-sm font-semibold text-slate-100">{task.title}</h4>
            <div className="flex gap-2 opacity-0 transition group-hover:opacity-100">
              <button
                type="button"
                onClick={() => onEdit(task)}
                className="rounded-md border border-slate-700 px-2 py-1 text-xs font-medium uppercase tracking-wide text-slate-300 transition hover:border-primary/60 hover:text-primary-light"
              >
                Editar
              </button>
              <button
                type="button"
                onClick={() => onDelete(task)}
                className="rounded-md border border-red-500/60 px-2 py-1 text-xs font-semibold uppercase tracking-wide text-red-300 transition hover:bg-red-500/10"
              >
                Excluir
              </button>
            </div>
          </div>

          {task.description && (
            <p className="mt-2 text-xs text-slate-400" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
              {task.description}
            </p>
          )}

          <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
            <span>#{task.order ?? 0}</span>
            {dueDateLabel && <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px]">Entrega {dueDateLabel}</span>}
          </div>
        </div>
      )}
    </Draggable>
  );
};

TaskCard.propTypes = {
  task: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string,
    dueDate: PropTypes.string,
    status: PropTypes.string.isRequired,
    order: PropTypes.number,
  }).isRequired,
  index: PropTypes.number.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default TaskCard;
