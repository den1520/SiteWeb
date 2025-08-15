import React from 'react';
import { AdminProvider } from './context/AdminContext';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import ProductManagement from './components/ProductManagement';
import OrderHistory from './components/OrderHistory';
import AddProduct from './components/AddProduct';
import { useAdminContext } from './context/AdminContext';

function AppContent() {
  const { currentView } = useAdminContext();

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'products':
        return <ProductManagement />;
      case 'orders':
        return <OrderHistory />;
      case 'add-product':
        return <AddProduct />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout>
      {renderView()}
    </Layout>
  );
}

function App() {
  return (
    <AdminProvider>
      <div className="min-h-screen bg-gray-50">
        <AppContent />
      </div>
    </AdminProvider>
  );
}

export default App;