import { describe, expect, it } from "vitest";
import reducer, {
    addItem,
    clearCart,
    decreaseItemQuantity,
    getCurrentQuantityById,
    getTotalCartPrice,
    getTotalCartQuantity,
    increaseItemQuantity,
    removeItem,
} from "./cartSlice";

const margherita = {
    id: 1,
    name: "Margherita",
    unitPrice: 12,
    ingredients: ["tomato", "mozzarella"],
    soldOut: false,
};

const diavola = {
    id: 2,
    name: "Diavola",
    unitPrice: 16,
    ingredients: ["tomato", "spicy salami"],
    soldOut: false,
};

describe("cartSlice reducers", () => {
    it("addItem adds a new pizza with quantity 1", () => {
        const state = reducer({ cart: [] }, addItem(margherita));
        expect(state.cart).toEqual([{ ...margherita, quantity: 1 }]);
    });

    it("addItem increments an existing pizza instead of duplicating it", () => {
        const state = reducer(
            { cart: [{ ...margherita, quantity: 2 }] },
            addItem(margherita),
        );
        expect(state.cart).toHaveLength(1);
        expect(state.cart[0].quantity).toBe(3);
    });

    it("addItem ignores a sold-out pizza", () => {
        const state = reducer(
            { cart: [] },
            addItem({ ...margherita, soldOut: true }),
        );
        expect(state.cart).toEqual([]);
    });

    it("increaseItemQuantity is a no-op for sold-out or missing items", () => {
        const soldOut = { ...margherita, quantity: 1, soldOut: true };
        expect(
            reducer({ cart: [soldOut] }, increaseItemQuantity(1)).cart[0]
                .quantity,
        ).toBe(1);
        expect(
            reducer({ cart: [] }, increaseItemQuantity(999)).cart,
        ).toEqual([]);
    });

    it("decreaseItemQuantity removes the item when quantity reaches zero", () => {
        const state = reducer(
            {
                cart: [
                    { ...margherita, quantity: 1 },
                    { ...diavola, quantity: 1 },
                ],
            },
            decreaseItemQuantity(1),
        );
        expect(state.cart.map((item) => item.id)).toEqual([2]);
    });

    it("removeItem removes only the targeted pizza and clearCart empties all", () => {
        const start = {
            cart: [
                { ...margherita, quantity: 1 },
                { ...diavola, quantity: 2 },
            ],
        };
        expect(reducer(start, removeItem(1)).cart.map((i) => i.id)).toEqual([
            2,
        ]);
        expect(reducer(start, clearCart()).cart).toEqual([]);
    });
});

describe("cart selectors", () => {
    const state = {
        cart: {
            cart: [
                { ...margherita, quantity: 2 },
                { ...diavola, quantity: 3 },
            ],
        },
    };

    it("computes total quantity, total price, and per-item quantity", () => {
        expect(getTotalCartQuantity(state)).toBe(5);
        expect(getTotalCartPrice(state)).toBe(2 * 12 + 3 * 16);
        expect(getCurrentQuantityById(2)(state)).toBe(3);
        expect(getCurrentQuantityById(999)(state)).toBe(0);
    });
});
