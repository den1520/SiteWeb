export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  stock: number;
  category: string;
  soldOut: boolean;
  featured: boolean;
  createdAt: Date;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: Date;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
}

export interface AdminStats {
  totalProducts: number;
  activeProducts: number;
  soldOutProducts: number;
  totalOrders: number;
  totalRevenue: number;
  pendingOrders: number;
}