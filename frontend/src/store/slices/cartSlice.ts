import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import axios from 'axios';
import type { CartState, CartItem, Product } from '../../types';

const API = 'http://localhost:5000/api';

const initialState: CartState = {
  items: [],
  totalAmount: 0,
  loading: false,
};

const calculateTotal = (items: CartItem[]) => {
  return items.reduce((total, item) => {
    if (!item.product) return total;
    const price = item.product.price * (1 - (item.product.discount || 0) / 100);
    return total + price * item.quantity;
  }, 0);
};

const authHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// Fetch user's cart
export const fetchCart = createAsyncThunk('cart/fetchCart', async (_, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem('token');
    if (!token) return [];
    const response = await axios.get(`${API}/cart`, { headers: authHeader() });
    return response.data;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Failed to fetch cart');
  }
});

// Add item to cart — POST /api/cart
export const addToCartAsync = createAsyncThunk(
  'cart/addToCart',
  async (
    { product, size, color }: { product: Product; size: string; color: string },
    { rejectWithValue }
  ) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Please login to add items to cart');
        return rejectWithValue('Not authenticated');
      }
      const response = await axios.post(
        `${API}/cart`,
        { productId: product._id, quantity: 1, size, color },
        { headers: authHeader() }
      );
      toast.success('Added to cart successfully');
      return response.data;
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to add to cart');
      return rejectWithValue(error.response?.data?.message);
    }
  }
);

// Update cart item — PUT /api/cart/:itemId
export const updateCartItemAsync = createAsyncThunk(
  'cart/updateCartItem',
  async (
    { itemId, quantity }: { itemId: string; quantity: number },
    { rejectWithValue }
  ) => {
    try {
      const response = await axios.put(
        `${API}/cart/${itemId}`,
        { quantity },
        { headers: authHeader() }
      );
      return response.data;
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to update cart');
      return rejectWithValue(error.response?.data?.message);
    }
  }
);

// Remove item from cart — DELETE /api/cart/:itemId
export const removeFromCartAsync = createAsyncThunk(
  'cart/removeFromCart',
  async (itemId: string, { rejectWithValue }) => {
    try {
      const response = await axios.delete(`${API}/cart/${itemId}`, {
        headers: authHeader(),
      });
      toast.info('Removed from cart');
      return response.data;
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to remove from cart');
      return rejectWithValue(error.response?.data?.message);
    }
  }
);

// Clear entire cart — DELETE /api/cart
export const clearCartAsync = createAsyncThunk('cart/clearCart', async (_, { rejectWithValue }) => {
  try {
    await axios.delete(`${API}/cart`, { headers: authHeader() });
    return [];
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message);
  }
});

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    clearCartState: (state) => {
      state.items = [];
      state.totalAmount = 0;
      state.loading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch cart
      .addCase(fetchCart.pending, (state) => { state.loading = true; })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.items = action.payload;
        state.totalAmount = calculateTotal(action.payload);
        state.loading = false;
      })
      .addCase(fetchCart.rejected, (state) => { state.loading = false; })
      // Add to cart
      .addCase(addToCartAsync.fulfilled, (state, action) => {
        state.items = action.payload;
        state.totalAmount = calculateTotal(action.payload);
      })
      // Update cart item
      .addCase(updateCartItemAsync.fulfilled, (state, action) => {
        state.items = action.payload;
        state.totalAmount = calculateTotal(action.payload);
      })
      // Remove from cart
      .addCase(removeFromCartAsync.fulfilled, (state, action) => {
        state.items = action.payload;
        state.totalAmount = calculateTotal(action.payload);
      })
      // Clear cart
      .addCase(clearCartAsync.fulfilled, (state) => {
        state.items = [];
        state.totalAmount = 0;
      });
  },
});

export const { clearCartState } = cartSlice.actions;
export default cartSlice.reducer;

// Made with Bob
