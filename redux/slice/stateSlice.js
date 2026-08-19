import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import AxiosInstance from '../../api/axios/axios';
import endPoint from '../../api/endPoint/endpoint';

const initialState = {
    count: 0,
    list: [],
    selectedProduct: null,
    searchItem: "",
    sortOrder: "asc",
    selectedCategory: "all",
    categories: [],
    loading: false,
    error: null,
};

export const listData = createAsyncThunk(
    "products/listData",
    async (data, { rejectWithValue }) => {
        try {
            const rest = await AxiosInstance.get(endPoint.product);
            return rest.data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || "Product Failed");
        }
    },
);
// getProductById
export const getProductById = createAsyncThunk(
    "products/searchProducts",
    async (id, { rejectWithValue }) => {
        try {
            const rest = await AxiosInstance.get(`${endPoint.product}/${id}`);
            return rest.data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || "List Failed");
        }
    },
);
// getProductByCategory
export const getProductByCategory = createAsyncThunk(
    "products/productsCategory",
    async (category, { rejectWithValue }) => {
        try {
            const rest = await AxiosInstance.get(`${endPoint.product}/category/${category}`);
            return rest.data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || "Category Fetch Failed");
        }
    },
);

export const getCategories = createAsyncThunk(
    "products/getCategories",
    async (_, { rejectWithValue }) => {
        try {
            const rest = await AxiosInstance.get(endPoint.categories);
            return rest.data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || "Categories Fetch Failed");
        }
    },
);

const counterSlice = createSlice({
    name: "count",
    initialState,

    reducers: {
        increment: (state) => {
            state.count++;
        },

        decrement: (state) => {
            state.count--;
        },

        setSearchItem: (state, { payload }) => {
            state.searchItem = payload;
        },

        setSortOrder: (state, { payload }) => {
            state.sortOrder = payload;
        },

        setSelectedCategory: (state, { payload }) => {
            state.selectedCategory = payload;
        },
    },

    extraReducers: (builder) => {
        builder

            .addCase(listData.pending, (state, { payload }) => { state.loading = true; })

            .addCase(listData.fulfilled, (state, { payload }) => {
                state.loading = false;
                state.list = payload.products;
            })

            .addCase(listData.rejected, (state, { payload }) => {
                state.loading = false;
                state.error = payload;
            })

            // 

            .addCase(getProductById.pending, (state, { payload }) => { state.loading = true; })

            .addCase(getProductById.fulfilled, (state, { payload }) => {
                state.loading = false;
                state.selectedProduct = payload;
            })

            .addCase(getProductById.rejected, (state, { payload }) => {
                state.loading = false;
                state.error = payload;
            })

            // 

            .addCase(getProductByCategory.pending, (state, { payload }) => { state.loading = true; })

            .addCase(getProductByCategory.fulfilled, (state, { payload }) => {
                state.loading = false;
                state.list = payload.products;
            })

            .addCase(getProductByCategory.rejected, (state, { payload }) => {
                state.loading = false;
                state.error = payload;
            })

            // 

            .addCase(getCategories.pending, (state, { payload }) => { state.loading = true; })

            .addCase(getCategories.fulfilled, (state, { payload }) => {
                state.loading = false;
                state.categories = payload;
            })

            .addCase(getCategories.rejected, (state, { payload }) => {
                state.loading = false;
                state.error = payload;
            })

    }
    
})

export const { increment, decrement, setSearchItem, setSortOrder, setSelectedCategory } = counterSlice.actions;

export default counterSlice.reducer;