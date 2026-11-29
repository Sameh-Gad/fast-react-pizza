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
            className={`group flex flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${
                item.soldOut ? "opacity-75" : ""
            }`}
        >
            <div className="relative aspect-[16/10] overflow-hidden bg-orange-50">
                <img
                    src={item.imageUrl}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                {item.soldOut && (
                    <span className="absolute left-4 top-4 rounded-full bg-stone-900/85 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-white">
                        Sold out
                    </span>
                )}
            </div>
            <div className="flex flex-1 flex-col p-5">
                <div className="mb-3 flex items-start justify-between gap-3">
                    <h2 className="text-lg font-extrabold text-stone-900">
                        {item.name}
                    </h2>
                    <span className="shrink-0 rounded-full bg-orange-50 px-3 py-1 font-bold text-orange-700">
                        {formatCurrency(item.unitPrice)}
                    </span>
                </div>
                <p className="mb-5 flex-1 text-sm leading-5 text-stone-500">
                    {item.ingredients.join(" · ")}
                </p>

                {isInCart ? (
                    <div className="flex items-center justify-between gap-3 pt-1">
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
                        className="w-full"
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
