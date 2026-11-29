import { useFetcher, useLoaderData } from "react-router";
import Button from "../ui/Button";
import { formatCurrency } from "../utils/formatCurrency";

export default function Order() {
    const order = useLoaderData();
    const fetcher = useFetcher();
    const priorityError = fetcher.data?.error;

    return (
        <section className="mx-auto max-w-2xl rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-10">
            <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-orange-600">
                        Order details
                    </p>
                    <h1 className="text-3xl font-black text-stone-900">
                        Order #{order.id}
                    </h1>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    {order.priority && (
                        <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-orange-700">
                            Priority
                        </span>
                    )}
                    <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-stone-700">
                        {order.status}
                    </span>
                </div>
            </div>

            <div className="space-y-2 text-sm text-stone-700">
                <p>
                    <span className="font-semibold">Customer:</span>{" "}
                    {order.customer}
                </p>

                <p>
                    <span className="font-semibold">Phone:</span> {order.phone}
                </p>

                <p>
                    <span className="font-semibold">Delivery address:</span>{" "}
                    {order.address}
                </p>
            </div>

            <h2 className="mb-3 mt-8 text-lg font-bold text-stone-900">
                Your items
            </h2>

            <ul className="space-y-3">
                {order.cart.map((item) => (
                    <li
                        key={item.pizzaId}
                        className="flex justify-between gap-4 border-b border-stone-100 pb-3 text-sm"
                    >
                        <span>
                            {item.quantity} × {item.name}
                        </span>

                        <span className="font-semibold">
                            {formatCurrency(item.totalPrice)}
                        </span>
                    </li>
                ))}
            </ul>

            <p className="mt-5 text-right font-bold text-stone-900">
                Order total:{" "}
                {formatCurrency(order.orderPrice + (order.priorityPrice ?? 0))}
            </p>

            {!order.priority && (
                <fetcher.Form method="PATCH" className="mt-5 space-y-3">
                    {priorityError && (
                        <p
                            role="alert"
                            className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
                        >
                            {priorityError}
                        </p>
                    )}
                    <Button
                        type="submit"
                        size="sm"
                        disabled={fetcher.state === "submitting"}
                    >
                        {fetcher.state === "submitting"
                            ? "Making priority..."
                            : "Make priority"}
                    </Button>
                </fetcher.Form>
            )}
        </section>
    );
}
