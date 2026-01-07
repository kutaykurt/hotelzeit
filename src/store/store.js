import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { hotelApi } from '../services/hotelApi';
import favoritesReducer from './favoritesSlice';
import reviewsReducer from './reviewsSlice';

export const store = configureStore({
    reducer: {
        [hotelApi.reducerPath]: hotelApi.reducer,
        favorites: favoritesReducer,
        reviews: reviewsReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(hotelApi.middleware),
});

setupListeners(store.dispatch);
