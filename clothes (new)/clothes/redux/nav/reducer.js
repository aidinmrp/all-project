import { SET_SYSTEM_MODE } from "./actionType";

const initialState = {
  systemValue: 'light', // مقدار پیش‌فرض، بدون استفاده از window
};

const navReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_SYSTEM_MODE:
      return {
        ...state,
        systemValue: action.payload,
      };
    default:
      return state;
  }
};

export default navReducer;
