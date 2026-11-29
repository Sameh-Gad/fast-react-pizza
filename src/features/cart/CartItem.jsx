import { useDispatch } from "react-redux";
import Button from "../../ui/Button";
import QuantityStepper from "../../ui/QuantityStepper";
import { formatCurrency } from "../../utils/formatCurrency";
import {
    decreaseItemQuantity,
    increaseItemQuantity,
    removeItem,
} from "./cartSlice";

export default function CartItem({ item }) {
    const dispatch = useDispatch();

    return (
        <li className="flex flex-col gap-4 rounded-3xl border border-stone-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
            <img
                src={item.imageUrl}
                alt=""
                className="h-28 w-full rounded-2xl object-cover sm:w-36"
            />
            <div className="min-w-0 flex-1">
                <h2 className="mb-1 text-lg font-extrabold text-stone-900">
                    {item.name}
                </h2>
                <p className="mb-3 text-sm text-stone-500">
                    {item.ingredients.join(" · ")}
                </p>
                <p className="font-bold text-stone-800">
                    {formatCurrency(item.unitPrice)}{" "}
                    <span className="font-normal text-stone-400">each</span>
                </p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 sm:flex-col sm:items-end">
                <QuantityStepper
                    quantity={item.quantity}
                    itemName={item.name}
                    onDecrease={() => dispatch(decreaseItemQuantity(item.id))}
                    onIncrease={() => dispatch(increaseItemQuantity(item.id))}
                    disableIncrease={Boolean(item.soldOut)}
                />
                <p className="font-black text-stone-900">
                    {formatCurrency(item.unitPrice * item.quantity)}
                </p>
                <Button
                    variant="remove"
                    onClick={() => dispatch(removeItem(item.id))}
                >
                    Remove
                </Button>
            </div>
        </li>
    );
}
