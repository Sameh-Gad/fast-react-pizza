import { Link } from "react-router";

const BASE_CLASS =
    "inline-flex items-center justify-center rounded-full font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 disabled:cursor-not-allowed";

const VARIANTS = {
    primary:
        "bg-orange-500 text-white hover:bg-orange-600 disabled:bg-stone-300 disabled:opacity-50",
    dark: "bg-stone-900 text-white hover:bg-orange-600 disabled:bg-stone-200 disabled:text-stone-500",
    secondary:
        "border border-stone-200 text-stone-700 hover:bg-stone-50 disabled:opacity-50",
    darkOutline:
        "border border-white/20 font-semibold text-white hover:bg-white/10 disabled:opacity-40",
    remove: "rounded-none text-xs font-semibold text-stone-400 underline decoration-stone-300 underline-offset-4 hover:text-red-600 disabled:opacity-50",
};

const SIZES = {
    none: "",
    sm: "px-5 py-2.5 text-sm",
    md: "px-6 py-3 text-sm",
    lg: "min-h-12 px-7 py-3 text-base",
};

export default function Button({
    to,
    variant = "primary",
    size = variant === "remove" ? "none" : "md",
    type = "button",
    className = "",
    children,
    ...props
}) {
    const variantClass = VARIANTS[variant] ?? VARIANTS.primary;
    const sizeClass = SIZES[size] ?? SIZES.md;
    const combinedClassName =
        `${BASE_CLASS} ${variantClass} ${sizeClass} ${className}`.trim();

    if (to) {
        return (
            <Link to={to} className={combinedClassName} {...props}>
                {children}
            </Link>
        );
    }

    return (
        <button type={type} className={combinedClassName} {...props}>
            {children}
        </button>
    );
}
