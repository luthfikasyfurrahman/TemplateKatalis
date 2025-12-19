import React from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  ShoppingCart, 
  BarChart3, 
  Settings,
  ChevronDown,
  Menu,
  X,
  LogOut
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen, onLogout }) => {

  const menuItems = [
    { icon: LayoutDashboard, label: 'Explorer', active: true },
    { icon: Settings, label: 'Setting', active: false },
  ];

  return (
    <>
      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-40
          w-72 bg-gray-900 text-white
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-center gap-3 h-20 border-b border-gray-800 px-4">
            <img 
              src="/KAF-Logo.svg" 
              alt="KATALIS Logo" 
              className="h-12 w-auto"
            />
            <h1 className="text-2xl font-bold text-white">KATALIS</h1>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-6">
            <ul className="space-y-2 px-4">
              {menuItems.map((item, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className={`
                      flex items-center gap-3 px-4 py-3 rounded-lg
                      transition-colors duration-200
                      ${item.active 
                        ? 'bg-primary-600 text-white' 
                        : 'text-gray-300 hover:bg-gray-800'
                      }
                    `}
                  >
                    <item.icon size={20} />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* User Profile */}
          <div className="border-t border-gray-800 p-4 space-y-2">
            <div className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 cursor-pointer">
              <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center">
                <span className="text-sm font-semibold">AD</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Admin User</p>
                <p className="text-xs text-gray-400">admin@katalis.com</p>
              </div>
              <ChevronDown size={16} />
            </div>
            <button
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-900/30 transition-colors"
            >
              <LogOut size={20} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
