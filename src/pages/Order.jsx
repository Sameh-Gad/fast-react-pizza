import { useEffect, useState } from "react";
import { useFetcher, useLoaderData } from "react-router";
import Button from "../ui/Button";
import { formatCurrency } from "../utils/formatCurrency";

const ORDER_STEPS = [
    "Order accepted",
    "Food ready",
    "On the way",
    "Time to eat",
];

function getCurrentStep(status) {
    const normalizedStatus = String(status ?? "")
        .toLowerCase()
        .replace(/[ _]+/g, "-");

    if (
        normalizedStatus.includes("delivered") ||
        normalizedStatus.includes("time-to-eat")
    ) {
        return 3;
    }

    if (
        normalizedStatus.includes("out-for-delivery") ||
        normalizedStatus.includes("on-the-way") ||
        normalizedStatus.includes("in-transit") ||
        normalizedStatus.includes("delivering")
    ) {
        return 2;
    }

    if (
        normalizedStatus.includes("preparing") ||
        normalizedStatus.includes("ready")
    ) {
        return 1;
    }

    return 0;
}

function formatStatus(status) {
    return String(status ?? "Status unavailable")
        .replace(/[-_]+/g, " ")
        .replace(/\b\w/g, (character) => character.toUpperCase());
}

export default function Order() {
    const order = useLoaderData();
    const fetcher = useFetcher();
    const priorityError = fetcher.data?.error;
    const [now, setNow] = useState(() => Date.now());
    const currentStep = getCurrentStep(order.status);
    const normalizedStatus = String(order.status ?? "").toLowerCase();
    const isDelivered = normalizedStatus.includes("delivered");
    const etaTimestamp = Date.parse(order.estimatedDelivery);
    const hasEta = Number.isFinite(etaTimestamp);
    const minutesLeft = hasEta
        ? Math.max(0, Math.ceil((etaTimestamp - now) / 60_000))
        : null;
    const estimatedDate = hasEta ? new Date(etaTimestamp) : null;
    const pizzaTotal = order.orderPrice;
    const priorityPrice = order.priorityPrice ?? 0;
    const finalTotal = pizzaTotal + priorityPrice;

    useEffect(() => {
        const intervalId = window.setInterval(() => setNow(Date.now()), 60_000);
        return () => window.clearInterval(intervalId);
    }, []);

    return (
        <section className="mx-auto max-w-5xl space-y-6">
            <div className="relative isolate overflow-hidden rounded-3xl bg-stone-900 p-5 text-white shadow-lg sm:p-8">
                <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-orange-300 via-orange-500 to-orange-300"
                />
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                        <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-orange-300">
                            Order tracking
                        </p>
                        <h1 className="break-words text-2xl font-black tracking-tight sm:text-3xl">
                            Order #{order.id}
                        </h1>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-orange-500 px-3 py-1.5 text-sm font-bold text-white">
                            {formatStatus(order.status)}
                        </span>
                        <span
                            className={`rounded-full px-3 py-1.5 text-sm font-bold ${
                                order.priority
                                    ? "bg-amber-200 text-amber-950"
                                    : "bg-white/10 text-stone-100"
                            }`}
                        >
                            {order.priority ? "Priority" : "Standard"}
                        </span>
                    </div>
                </div>

                <ol
                    aria-label="Order progress"
                    className="mt-7 grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-4 sm:gap-2"
                >
                    {ORDER_STEPS.map((step, index) => {
                        const isComplete = index < currentStep;
                        const isCurrent = index === currentStep;

                        return (
                            <li
                                key={step}
                                aria-current={isCurrent ? "step" : undefined}
                                className="min-w-0"
                            >
                                <div className="mb-2 flex items-center">
                                    <span
                                        aria-hidden="true"
                                        className={`grid size-8 shrink-0 place-items-center rounded-full text-sm font-bold ${
                                            isCurrent
                                                ? "bg-orange-400 text-stone-950 ring-4 ring-orange-400/20"
                                                : isComplete
                                                  ? "bg-orange-500 text-white"
                                                  : "bg-white/10 text-stone-400"
                                        }`}
                                    >
                                        {index + 1}
                                    </span>
                                    {index < ORDER_STEPS.length - 1 && (
                                        <span
                                            aria-hidden="true"
                                            className={`ml-2 hidden h-0.5 flex-1 sm:block ${
                                                isComplete
                                                    ? "bg-orange-400"
                                                    : "bg-white/15"
                                            }`}
                                        />
                                    )}
                                </div>
                                <span
                                    className={`block text-sm font-semibold leading-5 ${
                                        isCurrent || isComplete
                                            ? "text-white"
                                            : "text-stone-400"
                                    }`}
                                >
                                    {step}
                                </span>
                            </li>
                        );
                    })}
                </ol>

                <div className="mt-7 flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-stone-300">
                            Estimated delivery
                        </p>
                        {estimatedDate ? (
                            <time
                                dateTime={estimatedDate.toISOString()}
                                className="text-3xl font-black tracking-tight text-white sm:text-4xl"
                            >
                                {new Intl.DateTimeFormat(undefined, {
                                    hour: "numeric",
                                    minute: "2-digit",
                                }).format(estimatedDate)}
                            </time>
                        ) : (
                            <p className="text-2xl font-bold text-white">
                                Unavailable
                            </p>
                        )}
                    </div>
                    <p
                        aria-live="polite"
                        className="text-sm font-semibold text-orange-200 sm:text-right"
                    >
                        {isDelivered
                            ? "Delivered"
                            : !hasEta
                              ? "Delivery time unavailable"
                              : minutesLeft === 0
                                ? "Due any moment"
                                : `${minutesLeft} minute${minutesLeft === 1 ? "" : "s"} left`}
                    </p>
                </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
                <section
                    aria-labelledby="delivery-heading"
                    className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6"
                >
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-600">
                        Delivered to
                    </p>
                    <h2
                        id="delivery-heading"
                        className="mb-5 text-xl font-black text-stone-900"
                    >
                        Delivery details
                    </h2>
                    <dl className="space-y-4">
                        <div>
                            <dt className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                                Customer
                            </dt>
                            <dd className="mt-1 break-words text-sm font-semibold text-stone-900">
                                {order.customer}
                            </dd>
                        </div>
                        <div>
                            <dt className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                                Phone
                            </dt>
                            <dd className="mt-1 break-words text-sm font-semibold text-stone-900">
                                {order.phone}
                            </dd>
                        </div>
                        <div>
                            <dt className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                                Delivery address
                            </dt>
                            <dd className="mt-1 break-words text-sm leading-6 text-stone-700">
                                {order.address}
                            </dd>
                        </div>
                        {typeof order.paymentMethod === "string" &&
                            order.paymentMethod.trim() && (
                                <div>
                                    <dt className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                                        Payment method
                                    </dt>
                                    <dd className="mt-1 break-words text-sm font-semibold text-stone-900">
                                        {order.paymentMethod}
                                    </dd>
                                </div>
                            )}
                    </dl>
                </section>

                <section
                    aria-labelledby="summary-heading"
                    className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6"
                >
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-600">
                        Fresh from the oven
                    </p>
                    <h2
                        id="summary-heading"
                        className="mb-5 text-xl font-black text-stone-900"
                    >
                        Order summary
                    </h2>
                    <ul className="divide-y divide-stone-100">
                        {order.cart.map((item) => (
                            <li
                                key={item.pizzaId}
                                className="flex min-w-0 items-start justify-between gap-3 py-3 first:pt-0"
                            >
                                <div className="min-w-0">
                                    <p className="break-words text-sm font-bold text-stone-900">
                                        <span className="mr-1 text-orange-700">
                                            {item.quantity} ×
                                        </span>
                                        {item.name}
                                    </p>
                                    <p className="mt-1 text-xs text-stone-500">
                                        {formatCurrency(item.unitPrice)} each
                                    </p>
                                </div>
                                <span className="shrink-0 text-sm font-semibold text-stone-800">
                                    {formatCurrency(item.totalPrice)}
                                </span>
                            </li>
                        ))}
                    </ul>

                    <dl className="mt-3 space-y-2 border-t border-stone-200 pt-4 text-sm">
                        <div className="flex justify-between gap-4 text-stone-600">
                            <dt>Pizza total</dt>
                            <dd className="font-semibold text-stone-900">
                                {formatCurrency(pizzaTotal)}
                            </dd>
                        </div>
                        <div className="flex justify-between gap-4 text-stone-600">
                            <dt>Priority price</dt>
                            <dd className="font-semibold text-stone-900">
                                {formatCurrency(priorityPrice)}
                            </dd>
                        </div>
                        <div className="flex justify-between gap-4 border-t border-stone-100 pt-3 text-base font-black text-stone-900">
                            <dt>Final total</dt>
                            <dd>{formatCurrency(finalTotal)}</dd>
                        </div>
                    </dl>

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
            </div>
        </section>
    );
}
