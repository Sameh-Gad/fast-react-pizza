import { isRouteErrorResponse, useRouteError } from "react-router";
import Button from "./Button";

export default function RouteError() {
    const error = useRouteError();
    const message = isRouteErrorResponse(error)
        ? `${error.status} ${error.statusText}`.trim()
        : (error?.message ?? "Something went wrong.");

    return (
        <section
            role="alert"
            className="mx-auto max-w-2xl rounded-3xl border border-red-100 bg-white p-8 text-center shadow-sm"
        >
            <span
                className="mb-4 inline-grid size-14 place-items-center rounded-2xl bg-red-50 text-2xl font-bold text-red-600"
                aria-hidden="true"
            >
                !
            </span>
            <h1 className="mb-2 text-2xl font-black text-stone-900">
                {message}
            </h1>
            <p className="mb-6 text-stone-500">Please try again in a moment.</p>
            <Button to="/" size="sm">
                Back to home
            </Button>
        </section>
    );
}
