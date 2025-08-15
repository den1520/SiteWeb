import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Product, Order, AdminStats } from '../types';
import { mockProducts, mockOrders } from '../data/mockData';

interface AdminContextType {
  currentView: string;
  setCurrentView: (view: string) => void;
  products: Product[];
  orders: Order[];
  stats: AdminStats;
  addProduct: (product: Omit<Product, 'id' | 'createdAt'>) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  markAsSoldOut: (id: string) => void;
  updateStock: (id: string, newStock: number) => void;
  notifications: Notification[];
  addNotification: (message: string, type: 'success' | 'error' | 'info') => void;
  clearNotifications: () => void;
}

interface Notification {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
  timestamp: Date;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export function AdminProvider({ children }: { children: ReactNode }) {
  const [currentView, setCurrentView] = useState('dashboard');
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // Calculate stats
  const stats: AdminStats = {
    totalProducts: products.length,
    activeProducts: products.filter(p => p.stock > 0).length,
    soldOutProducts: products.filter(p => p.stock === 0).length,
    totalOrders: orders.length,
    totalRevenue: orders.reduce((sum, order) => sum + order.total, 0),
    pendingOrders: orders.filter(o => o.status === 'pending').length,
  };

  const addProduct = (productData: Omit<Product, 'id' | 'createdAt'>) => {
    const newProduct: Product = {
      ...productData,
      id: Date.now().toString(),
      createdAt: new Date(),
    };
    setProducts(prev => [newProduct, ...prev]);
    addNotification('Produit ajouté avec succès!', 'success');
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts(prev => prev.map(product => 
      product.id === id ? { ...product, ...updates } : product
    ));
    addNotification('Produit modifié avec succès!', 'success');
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(product => product.id !== id));
    addNotification('Produit supprimé avec succès!', 'success');
  };

  const markAsSoldOut = (id: string) => {
    updateProduct(id, { stock: 0, soldOut: true });
    addNotification('Produit marqué comme soldé', 'info');
  };

  const updateStock = (id: string, newStock: number) => {
    const soldOut = newStock === 0;
    updateProduct(id, { stock: newStock, soldOut });
    if (soldOut) {
      addNotification('Stock épuisé - Produit marqué comme soldé', 'info');
    }
  };

  const addNotification = (message: string, type: 'success' | 'error' | 'info') => {
    const notification: Notification = {
      id: Date.now().toString(),
      message,
      type,
      timestamp: new Date(),
    };
    setNotifications(prev => [notification, ...prev]);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== notification.id));
    }, 5000);
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  return (
    <AdminContext.Provider value={{
      currentView,
      setCurrentView,
      products,
      orders,
      stats,
      addProduct,
      updateProduct,
      deleteProduct,
      markAsSoldOut,
      updateStock,
      notifications,
      addNotification,
      clearNotifications,
    }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdminContext() {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error('useAdminContext must be used within an AdminProvider');
  }
  return context;
}