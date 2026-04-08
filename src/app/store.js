import { configureStore } from '@reduxjs/toolkit';
import prodReducer from './slicers/productSlicer';

export const store = configureStore({
  reducer: {
    product: prodReducer
  },
});