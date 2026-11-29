import { Outlet, useNavigation } from "react-router";
import Navbar from "../ui/Navbar";

export default function AppLayout() {
    const navigation = useNavigation();

    return (
        <div className="flex min-h-screen flex-col bg-stone-50 text-stone-800">
            <Navbar />
            <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
                {navigation.state === "loading" && (
                    <p
                        className="mb-6 text-center text-sm font-medium text-stone-500"
                        role="status"
                    >
                        Loading...
                    </p>
                )}
                <Outlet />
            </main>
            <footer className="border-t border-stone-200 bg-white px-4 py-5 text-center text-sm text-stone-500">
                Freshly baked, always delicious{" "}
                <span aria-hidden="true">🍕</span>
            </footer>
        </div>
    );
}
