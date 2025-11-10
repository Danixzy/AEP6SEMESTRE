import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { fetchProject } from '../api/projects';
import { createTask, deleteTask, fetchTasks, updateTask } from '../api/tasks';
import KanbanBoard from '../components/KanbanBoard';
import TaskModal from '../components/TaskModal';

const buildTaskMap = (columns, tasks) => {
  const initial = columns.reduce((acc, column) => ({ ...acc, [column]: [] }), {});

  tasks.forEach((task) => {
    const columnKey = initial[task.status] ? task.status : columns[0];
    initial[columnKey] = [...(initial[columnKey] || []), task];
  });

  return Object.keys(initial).reduce((acc, column) => {
    acc[column] = [...initial[column]].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    return acc;
  }, {});
};

const ProjectBoardPage = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [columns, setColumns] = useState([]);
  const [tasksByColumn, setTasksByColumn] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTask, setActiveTask] = useState(null);

  useEffect(() => {
    const loadBoard = async () => {
      setLoading(true);
      setError('');
      try {
        const [projectData, tasksData] = await Promise.all([
          fetchProject(projectId),
          fetchTasks(projectId),
        ]);
        setProject(projectData);
        const availableColumns = tasksData.columns || projectData.columns || [];
        setColumns(availableColumns);
        setTasksByColumn(buildTaskMap(availableColumns, tasksData.tasks || []));
      } catch (err) {
        const message = err?.response?.data?.message || 'Não foi possível carregar o quadro selecionado.';
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    loadBoard();
  }, [projectId]);

  const totalTasks = useMemo(
    () => Object.values(tasksByColumn).reduce((total, columnTasks) => total + columnTasks.length, 0),
    [tasksByColumn]
  );

  const handleCreateTask = async (columnId, payload) => {
    const newTask = await createTask(projectId, { ...payload, status: columnId });
    setTasksByColumn((prev) => {
      const updated = { ...prev };
      updated[columnId] = [...(updated[columnId] || []), newTask].sort(
        (a, b) => (a.order ?? 0) - (b.order ?? 0)
      );
      return updated;
    });
  };

  const handleDeleteTask = async (task) => {
    if (!window.confirm('Deseja realmente excluir esta tarefa?')) {
      return;
    }
    try {
      await deleteTask(projectId, task._id);
      setTasksByColumn((prev) => {
        const updated = { ...prev };
        updated[task.status] = (updated[task.status] || []).filter((item) => item._id !== task._id);
        return updated;
      });
    } catch (err) {
      const message = err?.response?.data?.message || 'Não foi possível excluir a tarefa.';
      setError(message);
    }
  };

  const handleSaveTask = async (updates) => {
    if (!activeTask) {
      return;
    }
    const response = await updateTask(projectId, activeTask._id, updates);
    const targetStatus = response.status;

    setTasksByColumn((prev) => {
      const updated = { ...prev };
      Object.keys(updated).forEach((column) => {
        updated[column] = updated[column].filter((item) => item._id !== response._id);
      });
      updated[targetStatus] = [...(updated[targetStatus] || []), response].sort(
        (a, b) => (a.order ?? 0) - (b.order ?? 0)
      );
      return updated;
    });
    setError('');
  };

  const handleDragEnd = async (result) => {
    const { source, destination } = result;

    if (!destination) {
      return;
    }

    const sourceColumn = source.droppableId;
    const destinationColumn = destination.droppableId;

    if (sourceColumn === destinationColumn && source.index === destination.index) {
      return;
    }

    const previousState = tasksByColumn;
    const sourceTasks = Array.from(previousState[sourceColumn] || []);
    const [movedTask] = sourceTasks.splice(source.index, 1);

    if (!movedTask) {
      return;
    }

    const updatedState = { ...previousState };

    if (sourceColumn === destinationColumn) {
      sourceTasks.splice(destination.index, 0, movedTask);
      updatedState[sourceColumn] = sourceTasks.map((task, index) => ({ ...task, order: index }));
    } else {
      const destinationTasks = Array.from(previousState[destinationColumn] || []);
      const movedToDestination = { ...movedTask, status: destinationColumn };
      destinationTasks.splice(destination.index, 0, movedToDestination);
      updatedState[sourceColumn] = sourceTasks.map((task, index) => ({ ...task, order: index }));
      updatedState[destinationColumn] = destinationTasks.map((task, index) => ({ ...task, order: index }));
    }

    setTasksByColumn(updatedState);

    const affectedColumns = sourceColumn === destinationColumn ? [sourceColumn] : [sourceColumn, destinationColumn];

    try {
      await Promise.all(
        affectedColumns.flatMap((columnId) =>
          (updatedState[columnId] || []).map((task, index) =>
            updateTask(projectId, task._id, { status: task.status, order: index })
          )
        )
      );
      setError('');
    } catch (err) {
      const message = err?.response?.data?.message || 'Não foi possível sincronizar a reorganização.';
      setError(message);
      setTasksByColumn(previousState);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-slate-300">
        Carregando quadro...
      </div>
    );
  }

  if (error && !project) {
    return (
      <div className="space-y-4 rounded-xl border border-red-600/40 bg-red-500/10 p-6 text-red-200">
        <p>{error}</p>
        <button
          type="button"
          onClick={() => navigate('/dashboard')}
          className="rounded-md border border-red-400 px-3 py-1 text-sm font-semibold uppercase tracking-wide hover:bg-red-500/20"
        >
          Voltar ao painel
        </button>
      </div>
    );
  }

  if (!project) {
    return null;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link to="/dashboard" className="text-xs uppercase tracking-wide text-slate-500 hover:text-primary-light">
            ← Voltar para os projetos
          </Link>
          <p className="mt-1 text-sm text-slate-400">{totalTasks} tarefas distribuídas entre {columns.length} colunas.</p>
        </div>
        {error && (
          <span className="rounded-md border border-yellow-500/40 bg-yellow-500/10 px-3 py-1 text-xs font-medium text-yellow-200">
            {error}
          </span>
        )}
      </div>

      <KanbanBoard
        project={project}
        columns={columns}
        tasksByColumn={tasksByColumn}
        onCreateTask={handleCreateTask}
        onEditTask={setActiveTask}
        onDeleteTask={handleDeleteTask}
        onDragEnd={handleDragEnd}
      />

      <TaskModal
        task={activeTask}
        columns={columns}
        onClose={() => setActiveTask(null)}
        onSave={handleSaveTask}
      />
    </div>
  );
};

export default ProjectBoardPage;
