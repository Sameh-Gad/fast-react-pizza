const BASE_CLASS =
    "border outline-none transition placeholder:text-stone-400 focus:border-orange-400 focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60";

const VARIANTS = {
    default:
        "w-full rounded-xl border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-800 focus:ring-orange-100",
    dark: "min-h-12 min-w-40 rounded-full border-white/20 bg-white/10 px-5 text-white focus:ring-orange-400/30",
    search: "w-full rounded-full border-stone-200 bg-stone-50 px-4 py-1.5 text-sm text-stone-800 focus:bg-white focus:ring-orange-100 sm:w-56 sm:focus:w-64",
};

export default function Input({
    variant = "default",
    className = "",
    ...props
}) {
    const variantClass = VARIANTS[variant] ?? VARIANTS.default;

    return (
        <input
            className={`${BASE_CLASS} ${variantClass} ${className}`.trim()}
            {...props}
        />
    );
}
