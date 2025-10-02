import { configureStore } from '@reduxjs/toolkit';
import navReducer from './nav/reducer';

const store = configureStore({
  reducer:{
    navPosition: navReducer,

  } 
});

export default store;