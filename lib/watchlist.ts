import { useSyncExternalStore } from "react";

// The watchlist is stored in the browser (localStorage) until accounts and a database exist.
const STORAGE_KEY = "watchtwr-watchlist";
const EMPTY: string[] = [];

let cachedRaw: string | null = null;
let cachedList: string[] = EMPTY;
const listeners = new Set<() => void>();

const read = (): string[] => {
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw === cachedRaw) return cachedList;
        cachedRaw = raw;
        const parsed: unknown = raw ? JSON.parse(raw) : [];
        cachedList = Array.isArray(parsed)
            ? parsed.filter((item): item is string => typeof item === "string")
            : EMPTY;
    } catch {
        cachedList = EMPTY;
    }
    return cachedList;
};

const write = (symbols: string[]) => {
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(symbols));
    } catch {
        // Storage can be unavailable (private mode, full quota). The list then resets on reload.
    }
    listeners.forEach((listener) => listener());
};

const subscribe = (listener: () => void) => {
    listeners.add(listener);
    window.addEventListener("storage", listener);
    return () => {
        listeners.delete(listener);
        window.removeEventListener("storage", listener);
    };
};

const subscribeNever = () => () => {};

export const useWatchlist = () => {
    const symbols = useSyncExternalStore(subscribe, read, () => EMPTY);
    const ready = useSyncExternalStore(subscribeNever, () => true, () => false);

    const has = (symbol: string) => symbols.includes(symbol);
    const remove = (symbol: string) => write(read().filter((item) => item !== symbol));
    const toggle = (symbol: string) => {
        const current = read();
        write(current.includes(symbol) ? current.filter((item) => item !== symbol) : [...current, symbol]);
    };

    return { symbols, ready, has, toggle, remove };
};
