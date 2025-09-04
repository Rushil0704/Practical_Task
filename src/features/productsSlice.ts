import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export interface Product {
    id: number;
    title: string;
    price: number;
    category: string;
}

interface ProductsState {
    products: Product[];
    loading: boolean;
    error: string | null;
}

const initialState: ProductsState = {
    products: [],
    loading: false,
    error: null,
};

export const fetchProducts = createAsyncThunk('products/fetchProducts', async (_, thunkAPI) => {
    try {
        const res = await fetch('https://dummyjson.com/products');
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Failed to fetch products');
        return data.products;
    } catch (err: unknown) {
        if (err instanceof Error) {
            return thunkAPI.rejectWithValue(err.message);
        }
        return thunkAPI.rejectWithValue('Failed to fetch products');
    }
});


export const createProduct = createAsyncThunk('products/createProduct', async (product: Omit<Product, 'id'>, thunkAPI) => {
    try {
        const res = await fetch('https://dummyjson.com/products/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(product),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Failed to create product');
        return data;
    } catch (err: unknown) {
        if (err instanceof Error) {
            return thunkAPI.rejectWithValue(err.message);
        }
        return thunkAPI.rejectWithValue('Failed to create product');
    }
});

export const updateProduct = createAsyncThunk('products/updateProduct', async (product: Product, thunkAPI) => {
    try {
        const res = await fetch(`https://dummyjson.com/products/${product.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(product),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Failed to update product');
        return data;
    } catch (err: unknown) {
        if (err instanceof Error) {
            return thunkAPI.rejectWithValue(err.message);
        }
        return thunkAPI.rejectWithValue('Failed to update product');
    }
});

export const deleteProduct = createAsyncThunk('products/deleteProduct', async (id: number, thunkAPI) => {
    try {
        const res = await fetch(`https://dummyjson.com/products/${id}`, {
            method: 'DELETE',
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Failed to delete product');
        return id;
    } catch (err: unknown) {
        if (err instanceof Error) {
            return thunkAPI.rejectWithValue(err.message);
        }
        return thunkAPI.rejectWithValue('Failed to delete product');
    }
});

const productsSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.products = action.payload;
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(createProduct.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(createProduct.fulfilled, (state, action) => {
                state.loading = false;
                state.products.push(action.payload);
            })
            .addCase(createProduct.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(updateProduct.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateProduct.fulfilled, (state, action) => {
                state.loading = false;
                state.products = state.products.map(p => p.id === action.payload.id ? action.payload : p);
            })
            .addCase(updateProduct.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(deleteProduct.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(deleteProduct.fulfilled, (state, action) => {
                state.loading = false;
                state.products = state.products.filter(p => p.id !== action.payload);
            })
            .addCase(deleteProduct.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });
    },
});

export default productsSlice.reducer;
