import { useSelector } from "react-redux";
import { Link, NavLink } from "react-router";
import {
    getTotalCartPrice,
    getTotalCartQuantity,
} from "../features/cart/cartSlice";
import SearchOrder from "../features/order/SearchOrder";
import { formatCount } from "../utils/formatCount";
import { formatCurrency } from "../utils/formatCurrency";

const navLinkClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition ${
        isActive
            ? "bg-orange-500 text-white"
            : "text-stone-600 hover:bg-orange-50 hover:text-orange-700"
    }`;

export default function Navbar() {
    const user = useSelector((state) => state.user.username);
    const totalQuantity = useSelector(getTotalCartQuantity);
    const totalPrice = useSelector(getTotalCartPrice);

    return (
        <header className="sticky top-0 z-10 border-b border-stone-200 bg-white/95 shadow-sm backdrop-blur">
            <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
                <Link
                    to="/"
                    className="flex items-center gap-2 text-lg font-black tracking-tight text-stone-900"
                >
                    <span
                        className="grid size-10 place-items-center rounded-2xl bg-orange-100 text-xl"
                        aria-hidden="true"
                    >
                        🍕
                    </span>
                    <span>Fast React Pizza</span>
                </Link>

                <SearchOrder />

                <div className="flex items-center gap-2 sm:gap-3">
                    {user && (
                        <p className="hidden text-sm font-medium text-stone-500 lg:block">
                            Hey,{" "}
                            <span className="font-bold text-stone-800">
                                {user}
                            </span>
                        </p>
                    )}
                    <div className="hidden text-right text-xs text-stone-500 md:block">
                        <p>{formatCount(totalQuantity, "item")}</p>
                        <p className="font-bold text-stone-800">
                            {formatCurrency(totalPrice)}
                        </p>
                    </div>
                    <nav
                        aria-label="Main navigation"
                        className="flex items-center gap-1 sm:gap-2"
                    >
                        <NavLink to="/" end className={navLinkClass}>
                            Home
                        </NavLink>
                        <NavLink to="/menu" className={navLinkClass}>
                            Menu
                        </NavLink>
                        <NavLink to="/cart" className={navLinkClass}>
                            Cart{totalQuantity > 0 && ` (${totalQuantity})`}
                        </NavLink>
                    </nav>
                </div>
            </div>
        </header>
    );
}
