import Button from "../ui/Button";

export default function NotFound() {
    return (
        <section className="mx-auto max-w-xl rounded-3xl border border-stone-200 bg-white px-6 py-12 text-center shadow-sm sm:px-10">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-orange-600">
                404
            </p>
            <h1 className="mb-3 text-3xl font-black text-stone-900">
                Page not found.
            </h1>
            <p className="mb-7 text-stone-500">
                The page you are looking for does not exist or may have moved.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
                <Button to="/menu">Browse the menu</Button>
                <Button to="/" variant="secondary">
                    Back to home
                </Button>
            </div>
        </section>
    );
}
