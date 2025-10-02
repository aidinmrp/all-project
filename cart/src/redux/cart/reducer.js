import { ADD_TO_CART, INCREMENT, DECREMENT, REMOVE_FROM_CART, CLEAR_CART } from "./actionType"

const updateLocalStorage = (cart) => {
    localStorage.setItem('shopping-cart', JSON.stringify(cart))
}

const initialState = {
    cart: localStorage.getItem('shopping-cart') ? JSON.parse(localStorage.getItem('shopping-cart')) : []
}

const cartReducer = (state = initialState, action) => {
    switch (action.type) {
        case ADD_TO_CART:
            const hasProduct = state.cart.find(p => p.id === action.payload.id) ? true : false;
            const updateCard = hasProduct ? state.cart.map(p => p.id === action.payload.id ? { ...p, qty: p.qty + 1 } : p) : [...state.cart, { ...action.payload, qty: 1 }];
            updateLocalStorage(updateCard)

            return {
                ...state,
                cart: updateCard
            }
        case INCREMENT:
            const incrementCard = state.cart.map(p => p.id === action.payload ? { ...p, qty: p.qty + 1 } : p);
            updateLocalStorage(incrementCard)

            return {
                ...state,
                cart: incrementCard
            }
        case DECREMENT:
            const product = state.cart.find(p => p.id === action.payload);
            const decrementCard = product.qty > 1 ? state.cart.map(p => p.id === action.payload ? { ...p, qty: p.qty - 1 } : p) : state.cart;
            updateLocalStorage(decrementCard)

            return {
                ...state,
                cart: decrementCard
            }
        case REMOVE_FROM_CART:
            const removeFromCard = state.cart.filter(p => p.id !== action.payload);
            updateLocalStorage(removeFromCard)

            return {
                ...state,
                cart: removeFromCard
            }
        case CLEAR_CART:
            updateLocalStorage([])
            return {
                ...state,
                cart: []
            }
        default:
            return state
    }
}

export default cartReducer;