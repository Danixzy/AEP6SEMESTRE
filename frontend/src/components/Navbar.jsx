import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="border-b border-slate-800 bg-slate-950/70">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4">
        <Link to="/dashboard" className="flex items-center gap-2 text-xl font-semibold text-primary-light">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white">DP</span>
          Dev Planner
        </Link>
        {user ? (
          <div className="flex items-center gap-4 text-sm text-slate-300">
            <span className="hidden sm:inline">Olá, {user.name}</span>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-md bg-slate-800 px-3 py-1 text-xs font-medium uppercase tracking-wide text-slate-100 transition hover:bg-slate-700"
            >
              Sair
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            className="rounded-md bg-primary px-3 py-1 text-sm font-medium text-white transition hover:bg-primary-dark"
          >
            Entrar
          </Link>
        )}
      </div>
    </header>
  );
};

export default Navbar;
