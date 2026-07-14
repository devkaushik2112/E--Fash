import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Product } from '../../types';

interface BuyNowItem {
  product: Product;
  quantity: number;
  size: string;
  color: string;
}

interface CheckoutState {
  mode: 'cart' | 'buyNow' | null;
  buyNowItem: BuyNowItem | null;
}

// Load initial state from sessionStorage
const loadCheckoutState = (): CheckoutState => {
  try {
    const savedState = sessionStorage.getItem('checkoutState');
    if (savedState) {
      return JSON.parse(savedState);
    }
  } catch (error) {
    console.error('Failed to load checkout state:', error);
  }
  return {
    mode: null,
    buyNowItem: null,
  };
};

const initialState: CheckoutState = loadCheckoutState();

const checkoutSlice = createSlice({
  name: 'checkout',
  initialState,
  reducers: {
    setCartCheckout: (state) => {
      state.mode = 'cart';
      state.buyNowItem = null;
      sessionStorage.setItem('checkoutState', JSON.stringify(state));
    },
    setBuyNowCheckout: (state, action: PayloadAction<BuyNowItem>) => {
      state.mode = 'buyNow';
      state.buyNowItem = action.payload;
      sessionStorage.setItem('checkoutState', JSON.stringify(state));
    },
    clearCheckout: (state) => {
      state.mode = null;
      state.buyNowItem = null;
      sessionStorage.removeItem('checkoutState');
    },
  },
});

export const { setCartCheckout, setBuyNowCheckout, clearCheckout } = checkoutSlice.actions;
export default checkoutSlice.reducer;

// Made with Bob
