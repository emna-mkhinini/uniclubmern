import { configureStore } from '@reduxjs/toolkit';

import eventReducer from './eventSlice';

import authReducer from './authSlice';

export const store = configureStore({

    reducer: {

        events: eventReducer,

        auth: authReducer

    }
});