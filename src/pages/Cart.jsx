import { useState } from "react";
import { useSelector } from "react-redux";
import CartItem from "../features/cart/CartItem";
import {
    getCart,
    getTotalCartPrice,
    getTotalCartQuantity,
} from "../features/cart/cartSlice";
import CreateOrder, { PRIORITY_RATE } from "../features/order/CreateOrder";
import Button from "../ui/Button";
import { formatCount } from "../utils/formatCount";
import { formatCurrency } from "../utils/formatCurrency";

export default function Cart() {
    const [withPriority, setWithPriority] = useState(false);
    const cart = useSelector(getCart);
    const totalQuantity = useSelector(getTotalCartQuantity);
    const totalPrice = useSelector(getTotalCartPrice);

    const priorityPrice = withPriority ? totalPrice * PRIORITY_RATE : 0;
    const finalPrice = totalPrice + priorityPrice;

    if (cart.length === 0) {
        return (
            <section>
                <div className="mx-auto max-w-xl rounded-3xl border border-stone-200 bg-white px-6 py-12 text-center shadow-sm sm:px-10">
                    <span
                        className="mb-4 inline-grid size-16 place-items-center rounded-2xl bg-orange-50 text-3xl"
                        aria-hidden="true"
                    >
                        🛒
                    </span>
                    <h1 className="mb-3 text-3xl font-black text-stone-900">
                        Your cart is taking a pizza break.
                    </h1>
                    <p className="mb-7 text-stone-500">
                        It’s empty for now. Let’s find something delicious.
                    </p>
                    <Button to="/menu" className="text-base">
                        Browse the menu
                    </Button>
                </div>
            </section>
        );
    }

    return (
        <section>
            <div className="mb-8">
                <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-orange-600">
                    Almost there
                </p>
                <h1 className="mb-2 text-3xl font-black tracking-tight text-stone-900 sm:text-4xl">
                    Your cart
                </h1>
                <p className="text-stone-500">
                    {formatCount(totalQuantity, "pizza")} ready for the oven.
                </p>
            </div>
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
                <ul className="m-0 min-w-0 list-none space-y-4 p-0">
                    {cart.map((item) => (
                        <CartItem key={item.id} item={item} />
                    ))}
                </ul>
                <aside className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
                    <div className="mb-5 flex items-center justify-between border-b border-stone-100 pb-5">
                        <h2 className="text-lg font-extrabold text-stone-900">
                            Order summary
                        </h2>
                        <span className="rounded-full bg-orange-50 px-3 py-1 text-sm font-bold text-orange-700">
                            {formatCount(totalQuantity, "item")}
                        </span>
                    </div>
                    <div className="mb-6 space-y-2 border-b border-stone-100 pb-5 text-sm">
                        <div className="flex justify-between text-stone-600">
                            <span>Subtotal</span>
                            <span className="font-semibold text-stone-800">
                                {formatCurrency(totalPrice)}
                            </span>
                        </div>
                        {withPriority && (
                            <div className="flex justify-between text-orange-700">
                                <span>
                                    Priority fee (
                                    {Math.round(PRIORITY_RATE * 100)}%)
                                </span>
                                <span className="font-semibold">
                                    {formatCurrency(priorityPrice)}
                                </span>
                            </div>
                        )}
                        <div className="flex justify-between pt-2 text-lg font-black text-stone-900">
                            <span>Final total</span>
                            <span>{formatCurrency(finalPrice)}</span>
                        </div>
                    </div>
                    <CreateOrder
                        withPriority={withPriority}
                        onWithPriorityChange={setWithPriority}
                    />
                </aside>
            </div>
        </section>
    );
}
