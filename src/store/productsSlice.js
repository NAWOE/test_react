import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchProducts = createAsyncThunk('products/fetchProducts', async () => {
  const { data } = await axios.get('https://fakestoreapi.com/products');
  return data.map((product) => ({ ...product, isLiked: false }));
});

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    allProducts: [],
    loadingStatus: 'idle',
    error: null,
  },
  reducers: {
    addProduct: (state, action) => {
      const newProduct = {
        ...action.payload,
        id: Date.now(),
        isLiked: false,
      };
      state.allProducts.unshift(newProduct);
    },
    removeProduct: (state, action) => {
      const productIdToRemove = action.payload;
      state.allProducts = state.allProducts.filter(
        (product) => product.id !== productIdToRemove
      );
    },
    toggleProductLike: (state, action) => {
      const productIdToToggle = action.payload;
      const product = state.allProducts.find(
        (product) => product.id === productIdToToggle
      );
      if (product) {
        product.isLiked = !product.isLiked;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loadingStatus = 'loading';
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loadingStatus = 'succeeded';
        state.allProducts = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loadingStatus = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { addProduct, removeProduct, toggleProductLike } = productsSlice.actions;

export default productsSlice.reducer;