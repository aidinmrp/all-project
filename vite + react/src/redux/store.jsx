import { configureStore } from '@reduxjs/toolkit';
import navReducer from './nav/reducer';
import packageReducer from './package/reducer';

const store = configureStore({
  reducer:{
    navPosition: navReducer,
    packagesReducer : packageReducer,
  } 
});

export default store;


