import { useState } from 'react';
import PropTypes from 'prop-types';

const TaskComposer = ({ columnId, onCreate }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('Descreva rapidamente a tarefa.');
      return;
    }

    setSubmitting(true);
    try {
      await onCreate(columnId, {
        title: title.trim(),
        description: description.trim(),
      });
      setTitle('');
      setDescription('');
    } catch (err) {
      const message = err?.response?.data?.message || 'Erro ao criar tarefa.';
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2 rounded-lg border border-dashed border-slate-700 bg-slate-900/60 p-3">
      <div>
        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Adicionar tarefa"
          className="w-full rounded-md border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
        />
      </div>
      <div>
        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Descrição rápida (opcional)"
          rows={2}
          className="w-full resize-none rounded-md border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-slate-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
        />
      </div>
      {error && <p className="text-xs text-red-400">{error}</p>}
      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-md bg-primary px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? 'Criando...' : 'Adicionar' }
      </button>
    </form>
  );
};

TaskComposer.propTypes = {
  columnId: PropTypes.string.isRequired,
  onCreate: PropTypes.func.isRequired,
};

export default TaskComposer;
