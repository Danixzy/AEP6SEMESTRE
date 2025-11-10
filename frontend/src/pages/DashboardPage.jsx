import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { createProject, deleteProject, fetchProjects } from '../api/projects';
import useAuth from '../hooks/useAuth';

const initialForm = {
  name: '',
  description: '',
};

const DashboardPage = () => {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState(initialForm);

  const sortedProjects = useMemo(
    () =>
      [...projects].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [projects]
  );

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const data = await fetchProjects();
        setProjects(data);
      } catch (err) {
        const message = err?.response?.data?.message || 'Não foi possível carregar seus projetos.';
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    loadProjects();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCreateProject = async (event) => {
    event.preventDefault();
    setError('');
    if (!form.name.trim()) {
      setError('Informe um nome para o projeto.');
      return;
    }

    setCreating(true);
    try {
      const newProject = await createProject({
        name: form.name.trim(),
        description: form.description.trim(),
      });
      setProjects((prev) => [newProject, ...prev]);
      setForm(initialForm);
    } catch (err) {
      const message = err?.response?.data?.message || 'Não foi possível criar o projeto.';
      setError(message);
    } finally {
      setCreating(false);
    }
  };

  const handleDeleteProject = async (projectId) => {
    if (!window.confirm('Deseja realmente excluir este projeto?')) {
      return;
    }
    try {
      await deleteProject(projectId);
      setProjects((prev) => prev.filter((project) => project._id !== projectId));
    } catch (err) {
      const message = err?.response?.data?.message || 'Erro ao excluir o projeto.';
      setError(message);
    }
  };

  return (
    <div className="space-y-8">
      <section className="rounded-xl border border-slate-800 bg-slate-950/60 p-6">
        <h2 className="text-xl font-semibold text-slate-100">Olá, {user?.name?.split(' ')[0]}!</h2>
        <p className="mt-2 text-sm text-slate-400">
          Organize aqui seus projetos de disciplinas, TCC e atividades pessoais usando o fluxo Kanban.
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <form
          onSubmit={handleCreateProject}
          className="rounded-xl border border-slate-800 bg-slate-950/60 p-6 shadow"
        >
          <h3 className="text-lg font-semibold text-slate-100">Criar novo projeto</h3>
          <p className="text-xs text-slate-400">Defina um quadro Kanban para acompanhar suas tarefas.</p>

          {error && <p className="mt-3 text-sm text-red-400">{error}</p>}

          <div className="mt-4 space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-300">
                Nome do projeto
              </label>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="mt-1 w-full rounded-md border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-slate-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
                placeholder="Ex: Plataforma de Engenharia de Software"
              />
            </div>
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-slate-300">
                Descrição (opcional)
              </label>
              <textarea
                id="description"
                name="description"
                rows={3}
                value={form.description}
                onChange={handleChange}
                className="mt-1 w-full rounded-md border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-slate-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
                placeholder="Objetivo, entregas, professores, squads..."
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={creating}
            className="mt-6 w-full rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-70"
          >
            {creating ? 'Criando...' : 'Criar projeto'}
          </button>
        </form>

        <div className="lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-100">Projetos recentes</h3>
            <span className="text-xs uppercase tracking-wide text-slate-500">
              {projects.length} {projects.length === 1 ? 'projeto' : 'projetos'}
            </span>
          </div>

          {loading ? (
            <div className="mt-6 grid gap-4">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="h-24 animate-pulse rounded-xl bg-slate-800/40" />
              ))}
            </div>
          ) : sortedProjects.length === 0 ? (
            <div className="mt-6 rounded-xl border border-dashed border-slate-700 bg-slate-950/40 p-6 text-sm text-slate-400">
              Você ainda não tem projetos. Comece criando um novo Kanban na lateral.
            </div>
          ) : (
            <ul className="mt-6 space-y-4">
              {sortedProjects.map((project) => (
                <li
                  key={project._id}
                  className="flex flex-col gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-4 transition hover:border-primary/60 hover:bg-slate-900/60 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <Link to={`/projects/${project._id}`} className="text-lg font-semibold text-primary-light">
                      {project.name}
                    </Link>
                    {project.description && (
                      <p className="text-sm text-slate-400">{project.description}</p>
                    )}
                    <p className="mt-1 text-xs uppercase tracking-wide text-slate-500">
                      {new Date(project.createdAt).toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      to={`/projects/${project._id}`}
                      className="rounded-md bg-slate-800 px-3 py-1 text-sm font-medium text-slate-100 transition hover:bg-slate-700"
                    >
                      Abrir quadro
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleDeleteProject(project._id)}
                      className="rounded-md border border-red-500/50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-red-300 transition hover:bg-red-500/10"
                    >
                      Excluir
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
