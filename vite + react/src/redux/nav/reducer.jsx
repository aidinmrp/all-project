import { SET_NAV, SET_NAV_BARS , SET_SYSTEM_MODE } from "./actionType";




const initialState = {
  isOpen: false,
  isClickBars: false,
  systemValue : window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light', 
};

const navReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_NAV:
      return {
        ...state,
        isOpen: action.payload,
      };
    case SET_NAV_BARS:
      return {
        ...state,
        isClickBars: action.payload,
      };
    case SET_SYSTEM_MODE:
      return{
        ...state,
        systemValue : action.payload
      }
    default:
      return state;
  }
};

export default navReducer;
