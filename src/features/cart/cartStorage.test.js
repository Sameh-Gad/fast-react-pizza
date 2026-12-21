import { afterEach, describe, expect, it, vi } from "vitest";
import { loadCartFromStorage } from "./cartSlice";

const valid = { id: 1, name: "Margherita", unitPrice: 12, quantity: 2, ingredients: ["tomato"] };
afterEach(() => { vi.restoreAllMocks(); localStorage.clear(); });

describe("loadCartFromStorage boundaries", () => {
    it("returns [] for corrupt JSON", () => {
        localStorage.setItem("fast_pizza_cart", "{not json");
        expect(loadCartFromStorage()).toEqual([]);
    });
    it("returns [] for non-array JSON", () => {
        localStorage.setItem("fast_pizza_cart", JSON.stringify({ cart: [valid] }));
        expect(loadCartFromStorage()).toEqual([]);
    });
    it("drops incomplete items, keeps valid ones", () => {
        localStorage.setItem("fast_pizza_cart", JSON.stringify([valid, { id: 2, name: "X" }, null, { ...valid, id: 3, quantity: 0 }]));
        expect(loadCartFromStorage()).toEqual([valid]);
    });
    it("returns [] when getItem throws", () => {
        vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new Error("denied"); });
        expect(loadCartFromStorage()).toEqual([]);
    });
    it("store subscription ignores setItem failure", async () => {
        vi.resetModules();
        vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("quota"); });
        const { default: store } = await import("../../store");
        const { addItem } = await import("./cartSlice");
        expect(() => store.dispatch(addItem({ ...valid, quantity: undefined, soldOut: false }))).not.toThrow();
        expect(store.getState().cart.cart).toHaveLength(1);
    });
});
