import { NavLink } from 'react-router-dom';
import { FaChartPie, FaUsers, FaRobot } from 'react-icons/fa';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', path: '/', icon: <FaChartPie /> },
    { name: 'Employees', path: '/employees', icon: <FaUsers /> },
    { name: 'AI Insights', path: '/recommendations', icon: <FaRobot /> },
  ];

  return (
    <div className="w-64 bg-dark-800 border-r border-dark-700 h-full flex flex-col transition-all duration-300 z-20">
      <div className="p-6 border-b border-dark-700">
        <h1 className="text-2xl font-black bg-gradient-to-r from-primary-500 to-indigo-400 bg-clip-text text-transparent">
          AuraHR.
        </h1>
      </div>

      <nav className="flex-1 py-6 px-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-primary-600/10 text-primary-500'
                  : 'text-gray-400 hover:bg-dark-700 hover:text-gray-200'
              }`
            }
          >
            <span className="text-lg">{item.icon}</span>
            {item.name}
          </NavLink>
        ))}
      </nav>
      
      <div className="p-4 border-t border-dark-700 text-center">
        <p className="text-xs text-gray-500">v1.0.0 - AI Powered</p>
      </div>
    </div>
  );
};

export default Sidebar;
