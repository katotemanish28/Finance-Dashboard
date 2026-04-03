import { useApp } from '../../context/AppContext';
import { ROLES } from '../../data/mockData';
import { Shield, Eye } from 'lucide-react';

export default function RoleSwitcher() {
  const { state, dispatch } = useApp();
  const isAdmin = state.role === ROLES.ADMIN;

  const toggle = () =>
    dispatch({
      type: 'SET_ROLE',
      payload: isAdmin ? ROLES.VIEWER : ROLES.ADMIN,
    });

  return (
    <button
      onClick={toggle}
      title={`Switch to ${isAdmin ? 'Viewer' : 'Admin'} role`}
      className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-300 ${
        isAdmin
          ? 'bg-accent-purple/20 text-accent-purple-light border-accent-purple/30 hover:bg-accent-purple/30'
          : 'bg-accent-cyan/10 text-accent-cyan border-accent-cyan/20 hover:bg-accent-cyan/20'
      }`}
    >
      {isAdmin ? <Shield size={13} /> : <Eye size={13} />}
      {isAdmin ? 'Admin' : 'Viewer'}
    </button>
  );
}
