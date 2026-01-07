import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    items: JSON.parse(localStorage.getItem('hotelzeit-favorites')) || [],
};

const favoritesSlice = createSlice({
    name: 'favorites',
    initialState,
    reducers: {
        toggleFavorite: (state, action) => {
            const hotel = action.payload;
            const index = state.items.findIndex((item) => item.id === hotel.id);

            if (index >= 0) {
                state.items.splice(index, 1);
            } else {
                state.items.push(hotel);
            }

            localStorage.setItem('hotelzeit-favorites', JSON.stringify(state.items));
        },
    },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
