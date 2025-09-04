// store.js
import { configureStore } from '@reduxjs/toolkit';
import venueReducer from './venueSlice';
// import avReducer from avSlice JS file
import avReducer from './avSlice';
// import the mealsReducer from the mealsSlice file
import mealsReducer from './mealsSlice';

export default configureStore({
  reducer: {
    venue: venueReducer,
    // provide the avSlice to the store
    av: avReducer,
    // provide the mealsReducer functionality
    meals: mealsReducer,
  },
});
