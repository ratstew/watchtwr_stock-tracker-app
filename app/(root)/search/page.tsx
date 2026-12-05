import StockSearch from "@/components/StockSearch";

const SearchPage = () => {
    return (
        <section className="mx-auto w-full max-w-4xl">
            <h1 className="mb-2 text-2xl font-semibold text-gray-100">Search</h1>
            <p className="mb-8 text-sm text-gray-500">
                Find companies listed on Nasdaq Stockholm by name, ticker or sector.
            </p>
            <StockSearch />
        </section>
    );
};

export default SearchPage;
