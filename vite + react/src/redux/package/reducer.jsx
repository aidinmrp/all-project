import { SET_PACKAGE } from "./actionType";

const initialState = {
    packages: []
}

const packageReducer = (state = initialState, action) => {
    switch (action.type) {
        case SET_PACKAGE:
            return {
                ...state,
                packages: action.payload
            }
        default:
            return state
    }
}

export default packageReducer;