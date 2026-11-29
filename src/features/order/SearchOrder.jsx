import { useState } from "react";
import { useNavigate } from "react-router";
import Input from "../../ui/Input";

export default function SearchOrder() {
    const [query, setQuery] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (event) => {
        event.preventDefault();
        const trimmed = query.trim().replace(/^#/, "");
        if (!trimmed) return;

        navigate(`/order/${encodeURIComponent(trimmed)}`);
        setQuery("");
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="w-full min-w-0 md:order-1 md:w-auto md:flex-none"
        >
            <label htmlFor="order-search" className="sr-only">
                Search order by ID
            </label>
            <Input
                id="order-search"
                type="search"
                variant="search"
                className="min-h-11 px-4"
                placeholder="Search order # (e.g. IIDSAT)"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
            />
        </form>
    );
}
