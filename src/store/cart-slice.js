import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from '../api/axios';

export const fetchCurrentCart = createAsyncThunk(
  'cart/fetchCurrentCart',
  async (userid, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`current-cart?userid=${userid}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message || error);
    }
  }
);

export const createCart = createAsyncThunk(
  'cart/createCart',
  async (item, headers, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post('/cart', {
        ...item
      }, {
        headers: {
          ...headers
        }
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message || error);
    }
  }
);

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    cartItems: {
      quantity: null,
      totalAmount: null,
      createdAt: null,
      updatedAt: null,
      status: null,
      trackingCode: null,
      userId: null,
      productIds: []
    },
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null
  },
  reducers: {
    increment(state, action) {
      const newItem = action.payload;
      const existingItem = state.cartItems.find(item => item.id === newItem.id);

      if (!existingItem) {
        // check if cart/current-cart?userid=6 -> if returned null then use /cart/add request with needed body params
        // if cart/current-cart?userid=6 didn't return null then use cart/update-cart request with needed body params
        state.cartItems.push({ ...newItem, quantity: 1 });
      }
    },
    decrement(state, action) {
      const itemIdToRemove = action.payload.id;
      const existingItemIndex = state.cartItems.findIndex(item => item.id === itemIdToRemove);

      if (existingItemIndex !== -1) {
        // if cartItems length is equal this means its the last item so instead of cart/update-cart request with needed body params the /cart/update-status request should be called with essential body params
        state.cartItems = state.cartItems.filter(item => item.id !== itemIdToRemove);
      }
    },
    removeItem(state, action) {
      const itemIdToRemove = action.payload.id;
      const existingItemIndex = state.cartItems.findIndex(item => item.id === itemIdToRemove);
      if (existingItemIndex !== -1) {
        // if cartItems length is equal this means its the last item so instead of cart/update-cart request with needed body params the /cart/update-status request should be called with essential body params
        state.cartItems = state.cartItems.filter(item => item.id !== itemIdToRemove);
      }
    },
    removeAll(state) {
      // use /cart/update-status request with essential body params as needed
      state.cartItems = [];
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCurrentCart.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchCurrentCart.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.cartItems = action.payload;
      })
      .addCase(fetchCurrentCart.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(createAsyncThunk.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(createAsyncThunk.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.cartItems.push(action.payload);
      })
      .addCase(createAsyncThunk.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  }
});

export const cartActions = cartSlice.actions;
export default cartSlice;
