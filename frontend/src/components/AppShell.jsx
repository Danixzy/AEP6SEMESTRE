import PropTypes from 'prop-types';
import Navbar from './Navbar';

const AppShell = ({ children }) => (
  <div className="min-h-screen bg-slate-900 text-slate-100">
    <Navbar />
    <main className="mx-auto w-full max-w-7xl px-4 py-8">{children}</main>
  </div>
);

AppShell.propTypes = {
  children: PropTypes.node,
};

AppShell.defaultProps = {
  children: null,
};

export default AppShell;
