import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  Home, 
  Truck, 
  FlaskConical, 
  Scale, 
  ArrowDownToLine, 
  ShoppingCart, 
  LogOut 
} from 'lucide-react';
import clsx from 'clsx';

const MENU_ITEMS = [
  { label: 'Dashboard', path: '/', icon: Home, roles: ['admin', 'garita', 'laboratorio', 'bascula', 'compras'] },
  { label: 'Garita', path: '/garita', icon: Truck, roles: ['admin', 'garita'] },
  { label: 'Laboratorio', path: '/laboratorio', icon: FlaskConical, roles: ['admin', 'laboratorio'] },
  { label: 'Báscula', path: '/bascula', icon: Scale, roles: ['admin', 'bascula'] },
  { label: 'Descargue', path: '/descargue', icon: ArrowDownToLine, roles: ['admin', 'bascula'] },
  { label: 'Compras', path: '/compras', icon: ShoppingCart, roles: ['admin', 'compras'] },
];

export const Sidebar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  if (!user) return null;

  const filteredItems = MENU_ITEMS.filter(item => item.roles.includes(user.role));

  return (
    <div className="w-64 bg-gray-900 text-white h-screen flex flex-col">
      <div className="p-4 text-xl font-bold border-b border-gray-700">
        Piladora ERP
      </div>
      <div className="p-4 border-b border-gray-700">
        <p className="text-sm text-gray-400">Bienvenido,</p>
        <p className="font-semibold">{user.name}</p>
        <p className="text-xs text-gray-500 uppercase">{user.role}</p>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {filteredItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={clsx(
                "flex items-center space-x-3 p-3 rounded-lg transition-colors",
                isActive ? "bg-blue-600 text-white" : "hover:bg-gray-800 text-gray-300"
              )}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-gray-700">
        <button
          onClick={logout}
          className="flex items-center space-x-3 w-full p-3 rounded-lg hover:bg-red-600 transition-colors text-gray-300 hover:text-white"
        >
          <LogOut size={20} />
          <span>Cerrar Sesión</span>
        </button>
      </div>
    </div>
  );
};
