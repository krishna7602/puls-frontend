import { Link, useLocation } from 'react-router-dom';
import { Home, Upload, Video } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import React from 'react';

const Sidebar = () => {
  const location = useLocation();
  const { user } = useAuth();

  const canUpload = user?.role === 'editor' || user?.role === 'admin';

  const menuItems = [
    { path: '/dashboard', icon: Home, label: 'Dashboard', roles: ['viewer', 'editor', 'admin'] },
    { path: '/upload', icon: Upload, label: 'Upload Video', roles: ['editor', 'admin'] },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <aside className="w-64 bg-white shadow-md min-h-screen">
      <nav className="p-4 space-y-2">
        {menuItems.map((item) => {
          if (!item.roles.includes(user?.role)) return null;

          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive(item.path)
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;