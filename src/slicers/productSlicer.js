import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = 'http://localhost:5000/product';

// READ
export const getProducts = createAsyncThunk('getProducts', async () => {
    const res = await axios.get(API_URL);
    return res.data;
});

// CREATE
export const createProduct = createAsyncThunk('createProduct', async (newProduct) => {
    const res = await axios.post(API_URL, newProduct);
    return res.data;
});

// UPDATE
export const updateProduct = createAsyncThunk('updateProduct', async (updatedData) => {
    // updatedData should include the ID (e.g., { id: 1, name: 'New Name' })
    const res = await axios.put(`${API_URL}/${updatedData.id}`, updatedData);
    return res.data;
});

// DELETE
export const deleteProduct = createAsyncThunk('deleteProduct', async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    return id; 
});

const prodSlice = createSlice({
    name: 'product',
    initialState: {
        products: []
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            // Handle Fetch
            .addCase(getProducts.fulfilled, (state, action) => {
                state.products = action.payload;
            })
            // Handle Create: Push the new product into the existing array
            .addCase(createProduct.fulfilled, (state, action) => {
                state.products.push(action.payload);
            })
            // Handle Update: Find by ID and replace
            .addCase(updateProduct.fulfilled, (state, action) => {
                const index = state.products.findIndex(p => p.id === action.payload.id);
                if (index !== -1) {
                    state.products[index] = action.payload;
                }
            })
            // Handle Delete: Filter out by ID
            .addCase(deleteProduct.fulfilled, (state, action) => {
                state.products = state.products.filter(p => p.id !== action.payload);
            });
    }
});

export default prodSlice.reducer;