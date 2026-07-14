import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import axios from 'axios';
import type { WishlistState, Product } from '../../types';

const API = 'http://localhost:5000/api';

const initialState: WishlistState = {
  items: [],
  loading: false,
};

const authHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// Fetch wishlist — GET /api/wishlist
export const fetchWishlist = createAsyncThunk('wishlist/fetchWishlist', async (_, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem('token');
    if (!token) return [];
    const response = await axios.get(`${API}/wishlist`, { headers: authHeader() });
    return response.data;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Failed to fetch wishlist');
  }
});

// Add to wishlist — POST /api/wishlist
export const addToWishlistAsync = createAsyncThunk(
  'wishlist/addToWishlist',
  async (product: Product, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Please login to add items to wishlist');
        return rejectWithValue('Not authenticated');
      }
      const response = await axios.post(
        `${API}/wishlist`,
        { productId: product._id },
        { headers: authHeader() }
      );
      toast.success('Added to wishlist');
      return response.data;
    } catch (error: any) {
      if (error.response?.data?.message === 'Product already in wishlist') {
        toast.info('Already in wishlist');
      } else {
        toast.error(error.response?.data?.message || 'Failed to add to wishlist');
      }
      return rejectWithValue(error.response?.data?.message);
    }
  }
);

// Remove from wishlist — DELETE /api/wishlist/:productId
export const removeFromWishlistAsync = createAsyncThunk(
  'wishlist/removeFromWishlist',
  async (productId: string, { rejectWithValue }) => {
    try {
      const response = await axios.delete(`${API}/wishlist/${productId}`, {
        headers: authHeader(),
      });
      toast.info('Removed from wishlist');
      return response.data;
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to remove from wishlist');
      return rejectWithValue(error.response?.data?.message);
    }
  }
);

// Clear wishlist — DELETE /api/wishlist
export const clearWishlistAsync = createAsyncThunk('wishlist/clearWishlist', async (_, { rejectWithValue }) => {
  try {
    await axios.delete(`${API}/wishlist`, { headers: authHeader() });
    return [];
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message);
  }
});

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    clearWishlistState: (state) => {
      state.items = [];
      state.loading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch wishlist
      .addCase(fetchWishlist.pending, (state) => { state.loading = true; })
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(fetchWishlist.rejected, (state) => { state.loading = false; })
      // Add to wishlist
      .addCase(addToWishlistAsync.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      // Remove from wishlist
      .addCase(removeFromWishlistAsync.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      // Clear wishlist
      .addCase(clearWishlistAsync.fulfilled, (state) => {
        state.items = [];
      });
  },
});

export const { clearWishlistState } = wishlistSlice.actions;
export default wishlistSlice.reducer;

// Made with Bob
