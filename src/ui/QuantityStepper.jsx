export default function QuantityStepper({
    quantity,
    itemName,
    onDecrease,
    onIncrease,
    disableIncrease = false,
}) {
    return (
        <div className="flex items-center gap-3 rounded-full bg-stone-100 p-1">
            <button
                type="button"
                aria-label={`Decrease ${itemName} quantity`}
                onClick={onDecrease}
                className="grid size-8 place-items-center rounded-full bg-white font-bold text-stone-700 shadow-sm transition hover:text-orange-600"
            >
                −
            </button>
            <span className="min-w-5 text-center text-sm font-bold">
                {quantity}
            </span>
            <button
                type="button"
                aria-label={`Increase ${itemName} quantity`}
                onClick={onIncrease}
                disabled={disableIncrease}
                className="grid size-8 place-items-center rounded-full bg-white font-bold text-stone-700 shadow-sm transition hover:text-orange-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
                +
            </button>
        </div>
    );
}
