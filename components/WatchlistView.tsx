'use client';

import Link from "next/link";
import { STOCKS } from "@/lib/stocks";
import { useWatchlist } from "@/lib/watchlist";

const WatchlistView = () => {
    const { symbols, ready, remove } = useWatchlist();

    if (!ready) return null;

    const items = symbols
        .map((symbol) => STOCKS.find((stock) => stock.symbol === symbol))
        .filter((stock): stock is (typeof STOCKS)[number] => Boolean(stock));

    if (items.length === 0) {
        return (
            <div className="rounded-lg border border-gray-600 bg-gray-800 px-6 py-14 text-center">
                <p className="font-medium text-gray-100">Your watchlist is empty</p>
                <p className="mt-1 text-sm text-gray-500">
                    Add companies from the search page to follow them here.
                </p>
                <Link href="/search" className="yellow-btn mt-6 inline-flex items-center px-6">
                    Browse stocks
                </Link>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            <p className="text-sm text-gray-500" aria-live="polite">
                {items.length} {items.length === 1 ? "stock" : "stocks"} on your watchlist
            </p>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map(({ symbol, name, sector, exchange }) => (
                    <li
                        key={symbol}
                        className="flex flex-col justify-between gap-6 rounded-lg border border-gray-600 bg-gray-800 p-5"
                    >
                        <div>
                            <p className="font-mono text-sm text-yellow-500">{symbol}</p>
                            <h2 className="mt-1 text-lg font-semibold">
                                <Link
                                    href={`/stocks/${symbol}`}
                                    className="text-gray-100 transition-colors hover:text-yellow-500"
                                >
                                    {name}
                                </Link>
                            </h2>
                            <p className="mt-1 text-sm text-gray-500">
                                {sector} · {exchange}
                            </p>
                        </div>
                        <div className="flex items-center justify-between">
                        <Link
                            href={`/stocks/${symbol}`}
                            className="text-sm font-medium text-yellow-500 transition-colors hover:text-yellow-400"
                        >
                            View details →
                        </Link>
                        <button
                            type="button"
                            onClick={() => remove(symbol)}
                            aria-label={`Remove ${name} from watchlist`}
                            className="cursor-pointer text-sm font-medium text-gray-400 transition-colors hover:text-red-400"
                        >
                            Remove
                        </button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default WatchlistView;
