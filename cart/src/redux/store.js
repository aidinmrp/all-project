import { configureStore } from '@reduxjs/toolkit';
import  productReducer from './products/reducer'
import  cartReducer from './cart/reducer'

const store = configureStore({
  reducer:{
    product: productReducer,
    shoppingCart: cartReducer
    
  } 
});

export default store;


