import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Product, Brecho, CartItem, OrderItem, SellerNotification, UserRole, Theme } from '../types';
import { INITIAL_PRODUCTS, INITIAL_BRECHOS, INITIAL_ORDERS, INITIAL_NOTIFICATIONS } from '../data/mockData';

export type ViewType = 
  | 'home'
  | 'explore'
  | 'product-detail'
  | 'brecho-detail'
  | 'favorites'
  | 'cart'
  | 'checkout'
  | 'order-success'
  | 'user-profile'
  | 'vintex-ai'
  | 'look-builder'
  | 'seller-dashboard'
  | 'seller-products'
  | 'seller-add-product'
  | 'seller-sales'
  | 'seller-notifications'
  | 'admin-dashboard'
  | 'admin-brechos'
  | 'admin-products';

interface AppContextType {
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
  theme: Theme;
  toggleTheme: () => void;
  
  // Data
  products: Product[];
  brechos: Brecho[];
  cart: CartItem[];
  favorites: string[];
  followedBrechos: string[];
  orders: OrderItem[];
  notifications: SellerNotification[];
  
  // Navigation Selection
  selectedProductId: string | null;
  setSelectedProductId: (id: string | null) => void;
  selectedBrechoId: string | null;
  setSelectedBrechoId: (id: string | null) => void;
  
  // Actions
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
  toggleFollowBrecho: (brechoId: string) => boolean;
  isFollowingBrecho: (brechoId: string) => boolean;
  
  // Seller / Admin Actions
  addProduct: (productData: Omit<Product, 'id' | 'views' | 'likes' | 'createdAt'>) => Product;
  updateProductStatus: (productId: string, status: 'active' | 'sold' | 'paused') => void;
  updateProductPrice: (productId: string, newPrice: number) => void;
  verifyBrecho: (brechoId: string, isVerified: boolean) => void;
  placeOrder: (shippingMethod: 'standard' | 'pickup', address: { name: string; street: string; city: string; zip: string }) => OrderItem;
  markNotificationRead: (notificationId: string) => void;
  
  // Filters
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  selectedSize: string;
  setSelectedSize: (size: string) => void;
  selectedCondition: string;
  setSelectedCondition: (cond: string) => void;
  selectedStyle: string;
  setSelectedStyle: (style: string) => void;
  maxPrice: number;
  setMaxPrice: (price: number) => void;
  resetFilters: () => void;
  
  // Modals
  isImageSearchOpen: boolean;
  setIsImageSearchOpen: (open: boolean) => void;
  isVerifyModalOpen: boolean;
  setIsVerifyModalOpen: (open: boolean) => void;
  selectedBrechoForVerify: Brecho | null;
  setSelectedBrechoForVerify: (brecho: Brecho | null) => void;
  isAiPriceSuggestOpen: boolean;
  setIsAiPriceSuggestOpen: (open: boolean) => void;

  // Checkout State
  lastOrderCode: string | null;
  viewProduct: (productId: string) => void;
  viewBrecho: (brechoId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [userRole, setUserRoleState] = useState<UserRole>('buyer');
  const [activeView, setActiveView] = useState<ViewType>('home');
  const [theme, setTheme] = useState<Theme>('light');
  
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [brechos, setBrechos] = useState<Brecho[]>(INITIAL_BRECHOS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>(['p1', 'p4']);
  const [followedBrechos, setFollowedBrechos] = useState<string[]>(['b1', 'b4']);
  const [orders, setOrders] = useState<OrderItem[]>(INITIAL_ORDERS);
  const [notifications, setNotifications] = useState<SellerNotification[]>(INITIAL_NOTIFICATIONS);
  
  const [selectedProductId, setSelectedProductId] = useState<string | null>('p1');
  const [selectedBrechoId, setSelectedBrechoId] = useState<string | null>('b1');
  const [lastOrderCode, setLastOrderCode] = useState<string | null>(null);

  // Modals
  const [isImageSearchOpen, setIsImageSearchOpen] = useState<boolean>(false);
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState<boolean>(false);
  const [selectedBrechoForVerify, setSelectedBrechoForVerify] = useState<Brecho | null>(null);
  const [isAiPriceSuggestOpen, setIsAiPriceSuggestOpen] = useState<boolean>(false);

  // Filters
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [selectedSize, setSelectedSize] = useState<string>('Todos');
  const [selectedCondition, setSelectedCondition] = useState<string>('Todas');
  const [selectedStyle, setSelectedStyle] = useState<string>('Todos');
  const [maxPrice, setMaxPrice] = useState<number>(300);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const setUserRole = (role: UserRole) => {
    setUserRoleState(role);
    if (role === 'buyer') {
      setActiveView('home');
    } else if (role === 'seller') {
      setActiveView('seller-dashboard');
    } else if (role === 'admin') {
      setActiveView('admin-dashboard');
    }
  };

  const viewProduct = (productId: string) => {
    setSelectedProductId(productId);
    setActiveView('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const viewBrecho = (brechoId: string) => {
    setSelectedBrechoId(brechoId);
    setActiveView('brecho-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleFavorite = (productId: string) => {
    setFavorites(prev => {
      const isFav = prev.includes(productId);
      const updated = isFav
        ? prev.filter(id => id !== productId)
        : [...prev, productId];
      return updated;
    });
  };

  const isFavorite = (productId: string) => favorites.includes(productId);

  const toggleFollowBrecho = (brechoId: string) => {
    let isNowFollowing = false;
    setFollowedBrechos(prev => {
      const isFollowing = prev.includes(brechoId);
      isNowFollowing = !isFollowing;
      return isFollowing
        ? prev.filter(id => id !== brechoId)
        : [...prev, brechoId];
    });
    setBrechos(prev =>
      prev.map(b =>
        b.id === brechoId
          ? {
              ...b,
              followersCount: b.followersCount + (isNowFollowing ? 1 : -1),
              isFollowing: isNowFollowing
            }
          : b
      )
    );
    return isNowFollowing;
  };

  const isFollowingBrecho = (brechoId: string) => followedBrechos.includes(brechoId);

  const addProduct = (
    productData: Omit<Product, 'id' | 'views' | 'likes' | 'createdAt'>
  ): Product => {
    const newProduct: Product = {
      ...productData,
      id: `p_${Date.now()}`,
      views: 1,
      likes: 0,
      createdAt: new Date().toISOString().split('T')[0]
    };

    setProducts(prev => [newProduct, ...prev]);

    // Add seller notification
    const newNotif: SellerNotification = {
      id: `n_${Date.now()}`,
      type: 'views',
      message: `Seu produto "${newProduct.name}" foi publicado com sucesso no Brechó Aurora.`,
      time: 'Agora mesmo',
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);

    return newProduct;
  };

  const updateProductStatus = (productId: string, status: 'active' | 'sold' | 'paused') => {
    setProducts(prev =>
      prev.map(p => (p.id === productId ? { ...p, status } : p))
    );
  };

  const updateProductPrice = (productId: string, newPrice: number) => {
    setProducts(prev =>
      prev.map(p => (p.id === productId ? { ...p, price: newPrice } : p))
    );
  };

  const verifyBrecho = (brechoId: string, isVerified: boolean) => {
    setBrechos(prev =>
      prev.map(b => (b.id === brechoId ? { ...b, isVerified } : b))
    );
    setProducts(prev =>
      prev.map(p =>
        p.brechoId === brechoId ? { ...p, isVerifiedBrecho: isVerified } : p
      )
    );
  };

  const placeOrder = (
    shippingMethod: 'standard' | 'pickup',
    address: { name: string; street: string; city: string; zip: string }
  ): OrderItem => {
    const subtotal = cart.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );
    const shipping = shippingMethod === 'standard' ? 12.90 : 0;
    const total = subtotal + shipping;
    const code = `VTX-${Math.floor(10000 + Math.random() * 90000)}`;

    const newOrder: OrderItem = {
      id: `o_${Date.now()}`,
      code,
      date: new Date().toISOString().split('T')[0],
      items: [...cart],
      subtotal,
      shipping,
      total,
      status: 'Novo pedido',
      shippingMethod,
      address,
      buyerName: address.name || 'Cliente Vintex'
    };

    setOrders(prev => [newOrder, ...prev]);
    setLastOrderCode(code);
    clearCart();

    // Notify seller
    const newNotif: SellerNotification = {
      id: `n_${Date.now()}`,
      type: 'sale',
      message: `🎉 Nova venda realizada! Pedido ${code} no valor de R$ ${total.toFixed(2)}.`,
      time: 'Agora mesmo',
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);

    return newOrder;
  };

  const markNotificationRead = (notificationId: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === notificationId ? { ...n, read: true } : n))
    );
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('Todas');
    setSelectedSize('Todos');
    setSelectedCondition('Todas');
    setSelectedStyle('Todos');
    setMaxPrice(300);
  };

  return (
    <AppContext.Provider
      value={{
        userRole,
        setUserRole,
        activeView,
        setActiveView,
        theme,
        toggleTheme,
        products,
        brechos,
        cart,
        favorites,
        followedBrechos,
        orders,
        notifications,
        selectedProductId,
        setSelectedProductId,
        selectedBrechoId,
        setSelectedBrechoId,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleFavorite,
        isFavorite,
        toggleFollowBrecho,
        isFollowingBrecho,
        addProduct,
        updateProductStatus,
        updateProductPrice,
        verifyBrecho,
        placeOrder,
        markNotificationRead,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        selectedSize,
        setSelectedSize,
        selectedCondition,
        setSelectedCondition,
        selectedStyle,
        setSelectedStyle,
        maxPrice,
        setMaxPrice,
        resetFilters,
        isImageSearchOpen,
        setIsImageSearchOpen,
        isVerifyModalOpen,
        setIsVerifyModalOpen,
        selectedBrechoForVerify,
        setSelectedBrechoForVerify,
        isAiPriceSuggestOpen,
        setIsAiPriceSuggestOpen,
        lastOrderCode,
        viewProduct,
        viewBrecho
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
