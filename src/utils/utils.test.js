import { describe, expect, it } from "vitest";
import { formatCount } from "./formatCount";
import { formatCurrency } from "./formatCurrency";
import { isValidPhone } from "./isValidPhone";

describe("formatCurrency", () => {
    it("formats amounts as USD with cents", () => {
        expect(formatCurrency(12)).toBe("$12.00");
        expect(formatCurrency(1234.5)).toBe("$1,234.50");
    });

    it("falls back to $0.00 for non-finite or non-numeric input", () => {
        expect(formatCurrency(Number.NaN)).toBe("$0.00");
        expect(formatCurrency("not-a-price")).toBe("$0.00");
        expect(formatCurrency(undefined)).toBe("$0.00");
    });
});

describe("isValidPhone", () => {
    it("accepts international and formatted numbers within 8-15 digits", () => {
        expect(isValidPhone("+20 100 000 0000")).toBe(true);
        expect(isValidPhone("(555) 123-4567")).toBe(true);
    });

    it("rejects numbers containing letters", () => {
        expect(isValidPhone("call-me-now")).toBe(false);
        expect(isValidPhone("+20 abc 000 0000")).toBe(false);
    });

    it("rejects numbers that are too short or too long", () => {
        expect(isValidPhone("1234567")).toBe(false);
        expect(isValidPhone("+1234567890123456")).toBe(false);
    });
});

describe("formatCount", () => {
    it("uses the singular form only for exactly 1", () => {
        expect(formatCount(1, "pizza")).toBe("1 pizza");
        expect(formatCount(0, "pizza")).toBe("0 pizzas");
        expect(formatCount(3, "pizza")).toBe("3 pizzas");
    });

    it("supports a custom plural", () => {
        expect(formatCount(2, "person", "people")).toBe("2 people");
    });
});
