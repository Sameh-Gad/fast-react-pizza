import { afterEach, describe, expect, it, vi } from "vitest";
import { createOrder, getMenu, getOrder } from "./apiRestaurant";

const respond = (body, ok = true) => vi.stubGlobal("fetch", vi.fn(async () => ({ ok, json: async () => body })));
afterEach(() => vi.unstubAllGlobals());

describe("apiRestaurant response validation", () => {
    it("returns menu array on valid payload", async () => {
        respond({ data: [{ id: 1 }] });
        await expect(getMenu()).resolves.toEqual([{ id: 1 }]);
    });
    it("throws on success without data", async () => {
        respond({ status: "success" });
        await expect(getMenu()).rejects.toThrow("Failed getting menu.");
    });
    it("throws on success with wrong shape", async () => {
        respond({ data: { id: 1 } });
        await expect(getMenu()).rejects.toThrow("Failed getting menu.");
        respond({ data: [{ id: 1 }] });
        await expect(getOrder(1)).rejects.toThrow("Couldn't find order #1.");
    });
    it("throws when created order lacks id", async () => {
        respond({ data: { customer: "x" } });
        await expect(createOrder({})).rejects.toThrow("Failed creating your order.");
    });
    it("throws friendly error on HTTP failure", async () => {
        respond({ message: "Nope" }, false);
        await expect(getMenu()).rejects.toThrow("Nope");
    });
});
