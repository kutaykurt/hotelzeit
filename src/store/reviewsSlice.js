import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    // Key: hotelId, Value: Array of reviews
    items: JSON.parse(localStorage.getItem('hotelzeit-reviews')) || {},
};

const reviewsSlice = createSlice({
    name: 'reviews',
    initialState,
    reducers: {
        addReview: (state, action) => {
            const { hotelId, review } = action.payload;
            if (!state.items[hotelId]) {
                state.items[hotelId] = [];
            }
            state.items[hotelId].unshift({
                id: Date.now().toString(),
                date: new Date().toLocaleDateString('de-DE'),
                ...review,
            });

            localStorage.setItem('hotelzeit-reviews', JSON.stringify(state.items));
        },
    },
});

export const { addReview } = reviewsSlice;
export default reviewsSlice.reducer;
