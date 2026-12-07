'use client';

import Link from "next/link";
import { useMemo, useState } from "react";
import { STOCKS } from "@/lib/stocks";
import { useWatchlist } from "@/lib/watchlist";

const StockSearch = () => {
    const [query, setQuery] = useState("");
    const { has, toggle } = useWatchlist();

    const results = useMemo(() => {
        const term = query.trim().toLowerCase();
        const matches = term
            ? STOCKS.filter(({ symbol, name, sector }) =>
                  [symbol, name, sector].some((value) => value.toLowerCase().includes(term))
              )
            : STOCKS;
        return [...matches].sort((a, b) => a.name.localeCompare(b.name));
    }, [query]);

    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <label htmlFor="stock-search" className="form-label">
                    Search stocks
                </label>
                <input
                    id="stock-search"
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search by company, ticker or sector"
                    autoComplete="off"
                    className="form-input w-full border"
                />
            </div>

            <p className="text-sm text-gray-500" aria-live="polite">
                {results.length} {results.length === 1 ? "result" : "results"}
            </p>

            {results.length === 0 ? (
                <div className="rounded-lg border border-gray-600 bg-gray-800 px-6 py-12 text-center">
                    <p className="font-medium text-gray-100">No stocks found</p>
                    <p className="mt-1 text-sm text-gray-500">
                        Try a different company name, ticker or sector.
                    </p>
                </div>
            ) : (
                <div className="overflow-x-auto rounded-lg border border-gray-600">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-700 text-gray-400">
                            <tr>
                                <th scope="col" className="px-4 py-3 font-medium">Company</th>
                                <th scope="col" className="px-4 py-3 font-medium">Symbol</th>
                                <th scope="col" className="hidden px-4 py-3 font-medium sm:table-cell">Sector</th>
                                <th scope="col" className="hidden px-4 py-3 font-medium md:table-cell">Exchange</th>
                                <th scope="col" className="px-4 py-3 text-right font-medium">Watchlist</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-600 bg-gray-800">
                            {results.map(({ symbol, name, sector, exchange }) => (
                                <tr key={symbol} className="transition-colors hover:bg-gray-700">
                                    <td className="px-4 py-3 font-medium">
                                        <Link
                                            href={`/stocks/${symbol}`}
                                            className="text-gray-100 transition-colors hover:text-yellow-500"
                                        >
                                            {name}
                                        </Link>
                                    </td>
                                    <td className="px-4 py-3 font-mono text-yellow-500">{symbol}</td>
                                    <td className="hidden px-4 py-3 sm:table-cell">{sector}</td>
                                    <td className="hidden px-4 py-3 md:table-cell">{exchange}</td>
                                    <td className="px-4 py-3 text-right">
                                        <button
                                            type="button"
                                            onClick={() => toggle(symbol)}
                                            aria-pressed={has(symbol)}
                                            aria-label={`${has(symbol) ? "Remove" : "Add"} ${name} ${has(symbol) ? "from" : "to"} watchlist`}
                                            className={`cursor-pointer rounded border px-3 py-1 text-xs font-medium transition-colors ${
                                                has(symbol)
                                                    ? "border-yellow-500 bg-yellow-500 text-gray-900"
                                                    : "border-gray-500 text-gray-400 hover:border-yellow-500 hover:text-yellow-500"
                                            }`}
                                        >
                                            {has(symbol) ? "Added" : "Add"}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default StockSearch;
