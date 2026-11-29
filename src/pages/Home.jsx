import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { setUsername as setUsernameAction } from "../features/user/userSlice";
import Button from "../ui/Button";
import Input from "../ui/Input";

export default function Home() {
    const [username, setUsername] = useState("");
    const savedUsername = useSelector((state) => state.user.username);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleSubmit = (event) => {
        event.preventDefault();
        if (!username.trim()) return;
        dispatch(setUsernameAction(username.trim()));
        navigate("/menu");
    };

    return (
        <section className="relative isolate flex min-h-[36rem] items-center overflow-hidden rounded-[2rem] bg-stone-950 px-5 py-12 text-white shadow-xl sm:min-h-[38rem] sm:px-12 sm:py-16 lg:min-h-[40rem] lg:px-16">
            <img
                src="/hero-pizza.jpg"
                alt="Fresh basil pizza in front of a glowing wood-fired oven"
                fetchPriority="high"
                className="absolute inset-0 z-0 size-full object-cover object-[62%_center]"
            />
            <div
                aria-hidden="true"
                className="absolute inset-0 z-0 bg-gradient-to-r from-stone-950/75 via-stone-950/35 to-transparent"
            />
            <div
                aria-hidden="true"
                className="absolute inset-0 z-0 bg-gradient-to-t from-stone-950/25 via-transparent to-transparent"
            />
            <div className="relative z-10 max-w-2xl">
                <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-stone-950/45 px-4 py-2 text-sm font-semibold text-orange-200 backdrop-blur-sm">
                    <span aria-hidden="true">✦</span> Hot, fresh & made for you
                </p>
                <h1 className="mb-5 text-4xl font-black leading-tight tracking-tight text-white sm:text-6xl">
                    Your next favorite pizza is{" "}
                    <span className="text-orange-400">one click away.</span>
                </h1>
                <p className="mb-8 max-w-xl text-base leading-7 text-stone-300 sm:text-lg">
                    Big flavors, fresh ingredients, and zero fuss. Pick your
                    favorite and we’ll get it ready.
                </p>
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                    <Button
                        to="/menu"
                        size="lg"
                        className="whitespace-nowrap shadow-lg shadow-orange-950/20 hover:bg-orange-400 focus-visible:outline-orange-300"
                    >
                        {savedUsername
                            ? `Continue ordering, ${savedUsername}`
                            : "Explore the menu"}{" "}
                        <span className="ml-2" aria-hidden="true">
                            →
                        </span>
                    </Button>

                    {!savedUsername && (
                        <form
                            onSubmit={handleSubmit}
                            className="flex flex-wrap items-center gap-2"
                        >
                            <label htmlFor="username" className="sr-only">
                                Your name
                            </label>
                            <Input
                                type="text"
                                id="username"
                                variant="dark"
                                value={username}
                                onChange={(event) =>
                                    setUsername(event.target.value)
                                }
                                placeholder="Your name"
                            />
                            <Button
                                type="submit"
                                variant="darkOutline"
                                size="lg"
                                disabled={!username.trim()}
                                className="px-5 disabled:border-white/40 disabled:bg-stone-950/70 disabled:text-white/75 disabled:opacity-100"
                            >
                                Start ordering
                            </Button>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
}
