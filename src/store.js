import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./features/cart/cartSlice";
import userReducer from "./features/user/userSlice";

const store = configureStore({
    reducer: {
        user: userReducer,
        cart: cartReducer,
    },
});

let previousCart = store.getState().cart.cart;

store.subscribe(() => {
    const currentCart = store.getState().cart.cart;
    if (currentCart === previousCart) return;
    previousCart = currentCart;

    try {
        localStorage.setItem("fast_pizza_cart", JSON.stringify(currentCart));
    } catch {
        // Ignore storage write errors (e.g., private mode quota)
    }
});

export default store;
