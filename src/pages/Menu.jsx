import { useDispatch, useSelector } from "react-redux";
import { useLoaderData } from "react-router";
import {
    addItem,
    decreaseItemQuantity,
    getCurrentQuantityById,
    increaseItemQuantity,
    removeItem,
} from "../features/cart/cartSlice";
import Button from "../ui/Button";
import QuantityStepper from "../ui/QuantityStepper";
import { formatCurrency } from "../utils/formatCurrency";

function MenuItem({ item }) {
    const dispatch = useDispatch();
    const currentQuantity = useSelector(getCurrentQuantityById(item.id));
    const isInCart = currentQuantity > 0;

    return (
        <li
            className={`group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-stone-200/80 bg-[#fffdf9] shadow-[0_8px_28px_-20px_rgba(68,48,28,0.4)] transition duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-[0_18px_38px_-22px_rgba(68,48,28,0.35)] focus-within:ring-2 focus-within:ring-orange-400 focus-within:ring-offset-2 focus-within:ring-offset-[#fbf8f2] ${
                item.soldOut ? "bg-stone-50" : ""
            }`}
        >
            <div className="relative aspect-[4/3] overflow-hidden bg-[#f3e8d8] p-2.5 sm:p-3">
                <img
                    src={item.imageUrl}
                    alt={item.name}
                    loading="lazy"
                    className={`h-full w-full rounded-[1.25rem] object-cover transition duration-500 ease-out group-hover:scale-[1.025] ${
                        item.soldOut ? "grayscale-[20%]" : ""
                    }`}
                />
                {item.soldOut && (
                    <span className="absolute left-5 top-5 rounded-full border border-white/70 bg-stone-950/85 px-3.5 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-white shadow-sm backdrop-blur-sm">
                        Sold out
                    </span>
                )}
            </div>
            <div className="flex flex-1 flex-col px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
                <div className="mb-2 flex items-start justify-between gap-3">
                    <h2 className="min-w-0 text-xl font-extrabold leading-tight tracking-[-0.035em] text-stone-900 sm:text-[1.35rem]">
                        {item.name}
                    </h2>
                    <span
                        aria-label={`Price ${formatCurrency(item.unitPrice)}`}
                        className="mt-0.5 shrink-0 rounded-full border border-orange-200/80 bg-orange-50/80 px-3 py-1.5 text-sm font-bold tabular-nums text-orange-800"
                    >
                        {formatCurrency(item.unitPrice)}
                    </span>
                </div>
                <p className="mb-6 flex-1 text-sm leading-6 text-stone-500">
                    {item.ingredients.join(" · ")}
                </p>

                {isInCart ? (
                    <div className="flex items-center justify-between gap-3 border-t border-stone-200/80 pt-4">
                        <QuantityStepper
                            quantity={currentQuantity}
                            itemName={item.name}
                            onDecrease={() =>
                                dispatch(decreaseItemQuantity(item.id))
                            }
                            onIncrease={() =>
                                dispatch(increaseItemQuantity(item.id))
                            }
                            disableIncrease={item.soldOut}
                        />

                        <Button
                            variant="remove"
                            onClick={() => dispatch(removeItem(item.id))}
                        >
                            Remove
                        </Button>
                    </div>
                ) : (
                    <Button
                        variant="dark"
                        onClick={() => dispatch(addItem(item))}
                        disabled={item.soldOut}
                        className="min-h-12 w-full rounded-2xl bg-stone-900 px-5 text-sm font-semibold tracking-wide shadow-[0_5px_12px_-7px_rgba(28,25,23,0.7)] transition duration-200 hover:-translate-y-0.5 hover:bg-orange-700 hover:shadow-md active:translate-y-0 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-orange-500 disabled:bg-stone-200 disabled:text-stone-500 disabled:shadow-none disabled:hover:translate-y-0"
                    >
                        {item.soldOut ? "Currently unavailable" : "Add to cart"}
                    </Button>
                )}
            </div>
        </li>
    );
}

export default function Menu() {
    const menu = useLoaderData();

    return (
        <section>
            <div className="mb-8">
                <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-orange-600">
                    Made fresh to order
                </p>
                <h1 className="mb-2 text-3xl font-black tracking-tight text-stone-900 sm:text-4xl">
                    Our menu
                </h1>
                <p className="text-stone-500">
                    Pick a classic or find a new favorite.
                </p>
            </div>
            <ul className="grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
                {menu.map((item) => (
                    <MenuItem key={item.id} item={item} />
                ))}
            </ul>
        </section>
    );
}
