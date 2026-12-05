import WatchlistView from "@/components/WatchlistView";

const WatchlistPage = () => {
    return (
        <section className="mx-auto w-full max-w-4xl">
            <h1 className="mb-2 text-2xl font-semibold text-gray-100">Watchlist</h1>
            <p className="mb-8 text-sm text-gray-500">
                The companies you follow. Your list is saved in this browser.
            </p>
            <WatchlistView />
        </section>
    );
};

export default WatchlistPage;
