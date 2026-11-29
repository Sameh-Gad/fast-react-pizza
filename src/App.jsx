import { createBrowserRouter, RouterProvider } from "react-router";
import AppLayout from "./pages/AppLayout";
import Cart from "./pages/Cart";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import { loader as menuLoader } from "./pages/menuLoader";
import NotFound from "./pages/NotFound";
import Order from "./pages/Order";
import {
    action as orderAction,
    loader as orderLoader,
} from "./pages/orderRoute";
import RouteError from "./ui/RouteError";

function HydrateFallback() {
    return (
        <div
            role="status"
            className="flex min-h-screen items-center justify-center bg-stone-50 text-sm font-medium text-stone-500"
        >
            Loading Fast React Pizza...
        </div>
    );
}

const router = createBrowserRouter([
    {
        path: "/",
        element: <AppLayout />,
        errorElement: <RouteError />,
        HydrateFallback,
        children: [
            {
                errorElement: <RouteError />,
                children: [
                    {
                        index: true,
                        element: <Home />,
                    },
                    {
                        path: "menu",
                        element: <Menu />,
                        loader: menuLoader,
                    },
                    {
                        path: "cart",
                        element: <Cart />,
                    },
                    {
                        path: "order/:orderId",
                        element: <Order />,
                        loader: orderLoader,
                        action: orderAction,
                    },
                    {
                        path: "*",
                        element: <NotFound />,
                    },
                ],
            },
        ],
    },
]);

export default function App() {
    return <RouterProvider router={router} />;
}
