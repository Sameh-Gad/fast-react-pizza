import { createSlice } from "@reduxjs/toolkit";

function isValidCartItem(item) {
    if (!item || typeof item !== "object") return false;

    const hasValidId =
        (typeof item.id === "number" && Number.isFinite(item.id)) ||
        (typeof item.id === "string" && item.id.trim() !== "");

    return (
        hasValidId &&
        typeof item.name === "string" &&
        item.name.trim() !== "" &&
        typeof item.unitPrice === "number" &&
        Number.isFinite(item.unitPrice) &&
        item.unitPrice >= 0 &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0 &&
        Array.isArray(item.ingredients) &&
        item.ingredients.every(
            (ingredient) => typeof ingredient === "string",
        ) &&
        (item.imageUrl === undefined || typeof item.imageUrl === "string")
    );
}

export function loadCartFromStorage() {
    try {
        const serializedCart = localStorage.getItem("fast_pizza_cart");
        if (!serializedCart) return [];
        const parsed = JSON.parse(serializedCart);
        if (!Array.isArray(parsed)) return [];
        return parsed.filter(isValidCartItem);
    } catch {
        return [];
    }
}

const cartSlice = createSlice({
    name: "cart",
    initialState: {
        cart: loadCartFromStorage(),
    },
    reducers: {
        addItem: (state, action) => {
            if (action.payload?.soldOut) return;

            const existingItem = state.cart.find(
                (item) => item.id === action.payload.id,
            );
            if (existingItem) {
                existingItem.quantity++;
            } else {
                state.cart.push({ ...action.payload, quantity: 1 });
            }
        },
        removeItem: (state, action) => {
            state.cart = state.cart.filter(
                (item) => item.id !== action.payload,
            );
        },
        increaseItemQuantity: (state, action) => {
            const item = state.cart.find((item) => item.id === action.payload);
            if (!item || item.soldOut) return;

            item.quantity++;
        },
        decreaseItemQuantity: (state, action) => {
            const item = state.cart.find((item) => item.id === action.payload);
            if (!item) return;

            item.quantity--;
            if (item.quantity === 0) {
                cartSlice.caseReducers.removeItem(state, action);
            }
        },
        clearCart: (state) => {
            state.cart = [];
        },
    },
});

export const {
    addItem,
    removeItem,
    increaseItemQuantity,
    decreaseItemQuantity,
    clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;

export const getCart = (state) => state.cart.cart;

export const getTotalCartQuantity = (state) =>
    state.cart.cart.reduce((sum, item) => sum + item.quantity, 0);

export const getTotalCartPrice = (state) =>
    state.cart.cart.reduce(
        (sum, item) => sum + item.unitPrice * item.quantity,
        0,
    );

export const getCurrentQuantityById = (id) => (state) =>
    state.cart.cart.find((item) => item.id === id)?.quantity ?? 0;
