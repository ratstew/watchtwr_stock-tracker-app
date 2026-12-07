'use client';

import { useWatchlist } from "@/lib/watchlist";

const WatchlistToggle = ({ symbol, name }: { symbol: string; name: string }) => {
    const { has, toggle, ready } = useWatchlist();
    const added = ready && has(symbol);

    return (
        <button
            type="button"
            onClick={() => toggle(symbol)}
            aria-pressed={added}
            aria-label={`${added ? "Remove" : "Add"} ${name} ${added ? "from" : "to"} watchlist`}
            className={`cursor-pointer rounded border px-4 py-2 text-sm font-medium transition-colors ${
                added
                    ? "border-yellow-500 bg-yellow-500 text-gray-900"
                    : "border-gray-500 text-gray-400 hover:border-yellow-500 hover:text-yellow-500"
            }`}
        >
            {added ? "On watchlist" : "Add to watchlist"}
        </button>
    );
};

export default WatchlistToggle;
