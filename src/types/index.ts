export type UserRole = 'buyer' | 'seller' | 'admin';
export type Theme = 'light' | 'dark';

export type ProductCondition = 'Novo' | 'Excelente' | 'Bom' | 'Usado';

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  size: string;
  condition: ProductCondition;
  category: string;
  color: string;
  brand: string;
  location: string;
  brechoId: string;
  brechoName: string;
  isVerifiedBrecho: boolean;
  images: string[];
  description: string;
  views: number;
  likes: number;
  status: 'active' | 'sold' | 'paused';
  createdAt: string;
  styleTags: string[];
}

export interface Brecho {
  id: string;
  name: string;
  isVerified: boolean;
  rating: number;
  reviewCount: number;
  salesCount: number;
  followersCount: number;
  location: string;
  bio: string;
  avatar: string;
  banner: string;
  isFollowing?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderItem {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  status: 'Novo pedido' | 'Preparando' | 'Enviado' | 'Finalizado';
  shippingMethod: 'standard' | 'pickup';
  address: {
    name: string;
    street: string;
    city: string;
    zip: string;
  };
  buyerName: string;
  code: string;
}

export interface SellerNotification {
  id: string;
  type: 'like' | 'sale' | 'follow' | 'views';
  message: string;
  time: string;
  read: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'vintex';
  text: string;
  recommendedProducts?: Product[];
  lookSet?: LookSet;
  time: string;
}

export interface LookSet {
  id: string;
  name: string;
  top: Product;
  bottom: Product;
  shoes: Product;
  accessory: Product;
  totalPrice: number;
}

export interface AdminStats {
  totalUsers: number;
  totalBrechos: number;
  totalProducts: number;
  totalVolume: number;
  pendingVerifications: number;
  flaggedProducts: number;
}
