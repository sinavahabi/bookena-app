import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from '../api/axios';

export const fetchCurrentCart = createAsyncThunk(
  'cart/fetchCurrentCart',
  async ({ userid, headers }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`cart/current-cart?userid=${userid}`, {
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

export const createCart = createAsyncThunk(
  'cart/createCart',
  async ({ params, headers }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post('/cart/add', {
        ...params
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

export const updateCart = createAsyncThunk(
  'cart/updateCart',
  async ({ params, headers }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.put('/cart/update-cart', {
        ...params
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

export const changeStatus = createAsyncThunk(
  'cart/changeStatus',
  async ({ params, headers }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.put('/cart/update-status', {
        ...params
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
    clearCart(state) {
      state.cartItems.quantity = null;
      state.cartItems.totalAmount = null;
      state.cartItems.createdAt = null;
      state.cartItems.updatedAt = null;
      state.cartItems.status = null;
      state.cartItems.trackingCode = null;
      state.cartItems.userId = null;
      state.cartItems.productIds = [];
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
      .addCase(createCart.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(createCart.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.cartItems = action.payload;
      })
      .addCase(createCart.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(updateCart.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(updateCart.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.cartItems = action.payload;
      })
      .addCase(updateCart.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(changeStatus.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(changeStatus.fulfilled, (state) => {
        state.status = 'succeeded';
        state.cartItems = {
          quantity: null,
          totalAmount: null,
          createdAt: null,
          updatedAt: null,
          status: null,
          trackingCode: null,
          userId: null,
          productIds: []
        };
      })
      .addCase(changeStatus.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  }
});

export const cartActions = cartSlice.actions;
export default cartSlice;
