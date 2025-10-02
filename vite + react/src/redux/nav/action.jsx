import { SET_NAV , SET_NAV_BARS , SET_SYSTEM_MODE } from './actionType';

export const setNav = (isOpen) => ({
  type: SET_NAV,
  payload: isOpen,
});

export const setNavBars = (isClick) => ({
  type : SET_NAV_BARS,
  payload : isClick,
})

export const setSystemMode = (systemValue) => ({
  type : SET_SYSTEM_MODE,
  payload : systemValue
})

