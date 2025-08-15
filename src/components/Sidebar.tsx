import React from 'react';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  Plus,
  BarChart3,
  Settings,
  Users
} from 'lucide-react';
import { useAdminContext } from '../context/AdminContext';

const navigation = [
  { name: 'Dashboard', icon: LayoutDashboard, key: 'dashboard' },
  { name: 'Produits', icon: Package, key: 'products' },
  { name: 'Ajouter Produit', icon: Plus, key: 'add-product' },
  { name: 'Commandes', icon: ShoppingBag, key: 'orders' },
  { name: 'Analyses', icon: BarChart3, key: 'analytics' },
  { name: 'Clients', icon: Users, key: 'customers' },
  { name: 'Paramètres', icon: Settings, key: 'settings' },
];

function Sidebar() {
  const { currentView, setCurrentView } = useAdminContext();

  return (
    <div className="bg-white w-64 shadow-lg flex flex-col">
      <div className="flex items-center justify-center h-16 px-4 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Package className="h-8 w-8 text-blue-600" />
          <span className="text-xl font-bold text-gray-900">Admin Panel</span>
        </div>
      </div>
      
      <nav className="mt-6 flex-1">
        <div className="px-3">
          {navigation.map((item) => {
            const isActive = currentView === item.key;
            return (
              <button
                key={item.name}
                onClick={() => setCurrentView(item.key)}
                className={`w-full group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
                  isActive
                    ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <item.icon
                  className={`mr-3 flex-shrink-0 h-5 w-5 ${
                    isActive ? 'text-blue-700' : 'text-gray-400 group-hover:text-gray-500'
                  }`}
                />
                {item.name}
              </button>
            );
          })}
        </div>
      </nav>

      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="flex-shrink-0">
            <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
              <span className="text-sm font-medium text-blue-700">AV</span>
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              Admin Vendeur
            </p>
            <p className="text-xs text-gray-500">
              admin@boutique.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;