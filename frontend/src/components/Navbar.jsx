import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { FaUserCircle, FaSignOutAlt } from 'react-icons/fa';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <header className="bg-dark-800 border-b border-dark-700 py-4 px-6 flex items-center justify-between shadow-sm z-10">
      <div className="flex items-center gap-4">
        <h2 className="text-xl font-bold text-gray-100 hidden sm:block">AI HR Analytics</h2>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <FaUserCircle className="text-gray-400 text-2xl" />
          <div className="hidden md:block">
            <p className="text-sm font-medium text-gray-200">{user?.name}</p>
            <p className="text-xs text-gray-400">Admin</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="text-gray-400 hover:text-red-400 transition-colors flex items-center gap-2 text-sm font-medium"
        >
          <FaSignOutAlt />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
