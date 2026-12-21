import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { createOrder } from "../../services/apiRestaurant";
import Button from "../../ui/Button";
import Input from "../../ui/Input";
import { formatCurrency } from "../../utils/formatCurrency";
import { isValidPhone } from "../../utils/isValidPhone";
import { clearCart, getCart, getTotalCartPrice } from "../cart/cartSlice";
import { fetchAddress, setAddress } from "../user/userSlice";

export const PRIORITY_RATE = 0.2;

function buildOrderPayload({ customer, phone, address, priority, cart }) {
    return {
        customer,
        phone,
        address,
        priority,
        cart: cart.map((item) => ({
            pizzaId: item.id,
            name: item.name,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            totalPrice: item.unitPrice * item.quantity,
        })),
    };
}

export default function CreateOrder({ withPriority, onWithPriorityChange }) {
    const cart = useSelector(getCart);
    const totalCartPrice = useSelector(getTotalCartPrice);
    const { username, address, addressStatus, addressError } = useSelector(
        (state) => state.user,
    );
    const isLoadingAddress = addressStatus === "loading";

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [phoneError, setPhoneError] = useState("");

    const priorityPrice = withPriority ? totalCartPrice * PRIORITY_RATE : 0;
    const finalPrice = totalCartPrice + priorityPrice;

    async function handleSubmit(event) {
        event.preventDefault();

        setErrorMessage("");
        setPhoneError("");

        const formData = new FormData(event.currentTarget);
        const customer = String(formData.get("customer") ?? "").trim();
        const phone = String(formData.get("phone") ?? "").trim();
        const deliveryAddress = String(formData.get("address") ?? "").trim();

        if (!customer || !deliveryAddress) {
            setErrorMessage(
                "Please provide both your name and delivery address.",
            );
            return;
        }

        if (!isValidPhone(phone)) {
            setPhoneError(
                "Please enter a valid phone number so we can contact you for delivery.",
            );
            return;
        }

        setIsSubmitting(true);

        try {
            const newOrder = buildOrderPayload({
                customer,
                phone,
                address: deliveryAddress,
                priority: withPriority,
                cart,
            });

            const createdOrder = await createOrder(newOrder);

            await navigate(`/order/${encodeURIComponent(createdOrder.id)}`);
            dispatch(clearCart());
        } catch (error) {
            setErrorMessage(
                error instanceof Error
                    ? error.message
                    : "Couldn't create your order. Please check your connection and try again.",
            );
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div>
      <p role="note" className="mb-6 rounded-md bg-yellow-100 px-4 py-3 text-sm text-yellow-900">Demo only — no real order or delivery. Please use fictional details.</p>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-stone-500">
                Delivery details
            </h3>

            <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="space-y-1.5">
                    <label
                        htmlFor="customer"
                        className="block text-sm font-semibold text-stone-700"
                    >
                        Your name
                    </label>

                    <Input
                        type="text"
                        name="customer"
                        id="customer"
                        defaultValue={username}
                        autoComplete="name"
                        required
                    />
                </div>

                <div className="space-y-1.5">
                    <label
                        htmlFor="phone"
                        className="block text-sm font-semibold text-stone-700"
                    >
                        Phone number
                    </label>

                    <Input
                        type="tel"
                        name="phone"
                        id="phone"
                        autoComplete="tel"
                        aria-invalid={Boolean(phoneError)}
                        aria-describedby={
                            phoneError ? "phone-error" : undefined
                        }
                        onChange={() => {
                            if (phoneError) setPhoneError("");
                        }}
                        required
                    />

                    {phoneError && (
                        <p
                            id="phone-error"
                            role="alert"
                            className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
                        >
                            {phoneError}
                        </p>
                    )}
                </div>

                <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                        <label
                            htmlFor="address"
                            className="block text-sm font-semibold text-stone-700"
                        >
                            Delivery address
                        </label>

                        <button
                            type="button"
                            disabled={isLoadingAddress}
                            onClick={() => dispatch(fetchAddress())}
                            className="text-xs font-bold text-orange-600 transition hover:text-orange-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {isLoadingAddress ? "Locating..." : "Get position"}
                        </button>
                    </div>

                    <Input
                        type="text"
                        name="address"
                        id="address"
                        value={address}
                        onChange={(event) =>
                            dispatch(setAddress(event.target.value))
                        }
                        disabled={isLoadingAddress}
                        autoComplete="street-address"
                        required
                    />

                    {addressStatus === "failed" && addressError && (
                        <p
                            role="alert"
                            className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
                        >
                            {addressError}
                        </p>
                    )}
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-stone-200 bg-stone-50/70 p-3">
                    <input
                        type="checkbox"
                        name="priority"
                        id="priority"
                        checked={withPriority}
                        onChange={(event) =>
                            onWithPriorityChange(event.target.checked)
                        }
                        className="size-4 accent-orange-500"
                    />
                    <label
                        htmlFor="priority"
                        className="cursor-pointer text-xs font-semibold text-stone-700"
                    >
                        Want to give your order priority? (+
                        {Math.round(PRIORITY_RATE * 100)}%)
                    </label>
                </div>

                {errorMessage && (
                    <p
                        role="alert"
                        className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
                    >
                        {errorMessage}
                    </p>
                )}

                <Button
                    type="submit"
                    disabled={
                        cart.length === 0 || isSubmitting || isLoadingAddress
                    }
                    className="w-full py-3.5 text-base"
                >
                    {isSubmitting
                        ? "Placing order..."
                        : `Place order (${formatCurrency(finalPrice)})`}
                </Button>
            </form>
        </div>
    );
}
