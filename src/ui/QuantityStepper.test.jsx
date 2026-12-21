import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import QuantityStepper from "./QuantityStepper";

describe("QuantityStepper", () => {
    it("shows the quantity and calls the decrease/increase handlers", async () => {
        const user = userEvent.setup();
        const onDecrease = vi.fn();
        const onIncrease = vi.fn();
        render(
            <QuantityStepper
                quantity={2}
                itemName="Margherita"
                onDecrease={onDecrease}
                onIncrease={onIncrease}
            />,
        );

        expect(screen.getByText("2")).toBeInTheDocument();
        await user.click(
            screen.getByRole("button", {
                name: "Increase Margherita quantity",
            }),
        );
        await user.click(
            screen.getByRole("button", {
                name: "Decrease Margherita quantity",
            }),
        );
        expect(onIncrease).toHaveBeenCalledTimes(1);
        expect(onDecrease).toHaveBeenCalledTimes(1);
    });

    it("disables increase when disableIncrease is set (e.g. sold out)", async () => {
        const user = userEvent.setup();
        const onIncrease = vi.fn();
        render(
            <QuantityStepper
                quantity={1}
                itemName="Diavola"
                onDecrease={vi.fn()}
                onIncrease={onIncrease}
                disableIncrease
            />,
        );

        const increase = screen.getByRole("button", {
            name: "Increase Diavola quantity",
        });
        expect(increase).toBeDisabled();
        await user.click(increase);
        expect(onIncrease).not.toHaveBeenCalled();
    });
});
