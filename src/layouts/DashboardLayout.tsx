import { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderKanban,
  Ticket,
  Receipt,
  LogOut,
  Menu,
  Bell,
  User
} from 'lucide-react';
import { USER_PROFILE } from '../data/mockData';

export default function DashboardLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Proyectos', path: '/proyectos', icon: FolderKanban },
    { name: 'Facturas', path: '/facturas', icon: Receipt },
    { name: 'Tickets', path: '/tickets', icon: Ticket },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Mobile sidebar*/}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-20 bg-gray-900/50 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar*/}
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 bg-[#1e3a8a] text-white transform transition-transform duration-200 lg:translate-x-0 lg:static lg:inset-0 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        <div className="flex flex-col h-32 justify-center px-6 border-b border-blue-800">
          <span className="text-2xl font-bold">Portal Cliente</span>
          <div className="flex items-center mt-4">
            <div className="bg-blue-700 p-1.5 rounded-full mr-3">
              <User className="h-5 w-5 text-blue-200" />
            </div>
            <div>
              <p className="text-sm font-medium">{USER_PROFILE.name}</p>
              <p className="text-xs text-blue-300">Desarrollador Web</p>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-2 mt-4">
          {navItems.map((item) => {
            const isActive = location.pathname.startsWith(item.path);
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${isActive
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-blue-100 hover:bg-blue-800 hover:text-white'
                  }`}
              >
                <Icon className={`mr-3 h-5 w-5 ${isActive ? 'text-white' : 'text-blue-300'}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-blue-800">
          <Link
            to="/login"
            className="flex items-center px-4 py-3 text-sm font-medium text-blue-200 rounded-lg hover:bg-red-600 hover:text-white transition-colors"
          >
            <LogOut className="mr-3 h-5 w-5" />
            Cerrar Sesión
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between lg:justify-end h-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-200 shadow-sm">
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2 text-gray-500 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary rounded-md"
            >
              <Menu className="h-6 w-6" />
            </button>
            <span className="ml-4 text-xl font-bold text-gray-800">Portal</span>
          </div>

          <div className="flex items-center">
            <button className="p-2 text-gray-400 hover:text-primary transition-colors relative">
              <Bell className="h-6 w-6" />
              <span className="absolute top-1.5 right-1.5 block h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white" />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-slate-50 p-4 lg:p-8">
          <div className="max-w-5xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
