export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'customer' | 'admin';
  avatar?: string;
  createdAt: string;
}

export interface Product {
  _id: string;
  name: string;
  brand: string;
  description: string;
  category: string;
  subcategory?: string;
  price: number;
  discount: number;
  rating: number;
  reviews: Review[];
  stock: number;
  sku?: string;
  sizes: string[];
  colors: string[];
  material: string;
  careInstructions: string;
  tags?: string[];
  featured?: boolean;
  trending?: boolean;
  status?: 'active' | 'inactive';
  images: string[];
  createdAt: string;
}

export interface Review {
  _id: string;
  user: User;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface CartItem {
  _id: string;
  product: Product;
  quantity: number;
  size: string;
  color: string;
}

export interface OrderItem {
  product: Product;
  quantity: number;
  size: string;
  color: string;
  price: number;
}

export interface Order {
  _id: string;
  user: User;
  items: OrderItem[];
  totalAmount: number;
  shippingAddress: Address;
  paymentMethod: string;
  paymentStatus: 'pending' | 'completed' | 'failed';
  orderStatus: 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
}

export interface Address {
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
}

export interface ProductState {
  products: Product[];
  currentProduct: Product | null;
  loading: boolean;
  error: string | null;
}

export interface CartState {
  items: CartItem[];
  totalAmount: number;
  loading: boolean;
}

export interface WishlistState {
  items: Product[];
  loading: boolean;
}

// Made with Bob
