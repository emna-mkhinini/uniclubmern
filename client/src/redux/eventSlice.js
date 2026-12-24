import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    items: [],
    category: ''
};

export const eventSlice = createSlice({

    name: 'events',

    initialState,

    reducers: {

        setEvents: (state, action) => {
            state.items = action.payload;
        },

        setCategory: (state, action) => {
            state.category = action.payload;
        },

        resetFilter: (state) => {
            state.category = '';
        },

        updateEvent: (state, action) => {

            const index = state.items.findIndex(
                event => event._id === action.payload._id
            );

            if (index !== -1) {

                state.items[index] = action.payload;

            }
        }
    }
});

export const {
    setEvents,
    setCategory,
    resetFilter,
    updateEvent
} = eventSlice.actions;

export default eventSlice.reducer;