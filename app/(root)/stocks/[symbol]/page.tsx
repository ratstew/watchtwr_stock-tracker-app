import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import TradingViewChart from "@/components/TradingViewWidget";
import TradingViewEmbed from "@/components/TradingViewEmbed";
import WatchlistToggle from "@/components/WatchlistToggle";
import { getStock, getTradingViewSymbol } from "@/lib/stocks";

type PageProps = { params: Promise<{ symbol: string }> };

export const generateMetadata = async ({ params }: PageProps): Promise<Metadata> => {
    const { symbol } = await params;
    const stock = getStock(symbol);
    return { title: stock ? `${stock.name} (${stock.symbol}) | watchtwr` : "Stock not found | watchtwr" };
};

const StockPage = async ({ params }: PageProps) => {
    const { symbol } = await params;
    const stock = getStock(symbol);
    if (!stock) notFound();

    const tvSymbol = getTradingViewSymbol(stock);

    return (
        <div className="space-y-10">
            <div>
                <Link href="/search" className="text-sm text-gray-500 transition-colors hover:text-yellow-500">
                    ← Back to search
                </Link>
                <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-semibold text-gray-100">{stock.name}</h1>
                        <p className="mt-1 text-sm text-gray-500">
                            <span className="font-mono text-yellow-500">{stock.symbol}</span> · {stock.sector} · {stock.exchange}
                        </p>
                    </div>
                    <WatchlistToggle symbol={stock.symbol} name={stock.name} />
                </div>
            </div>

            <TradingViewEmbed
                widget="symbol-info"
                height={180}
                config={{ symbol: tvSymbol, width: "100%", locale: "en", colorTheme: "dark", isTransparent: true }}
            />

            <section>
                <h2 className="mb-4 text-2xl font-semibold text-gray-100">Price Chart</h2>
                <TradingViewChart key={tvSymbol} symbol={tvSymbol} height={600} />
            </section>

            <section className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                <div className="min-w-0">
                    <h2 className="mb-4 text-2xl font-semibold text-gray-100">Company Profile</h2>
                    <TradingViewEmbed
                        widget="symbol-profile"
                        height={500}
                        config={{ symbol: tvSymbol, width: "100%", height: "100%", locale: "en", colorTheme: "dark", isTransparent: true }}
                    />
                </div>
                <div className="min-w-0">
                    <h2 className="mb-4 text-2xl font-semibold text-gray-100">Latest News</h2>
                    <TradingViewEmbed
                        widget="timeline"
                        height={500}
                        config={{ feedMode: "symbol", symbol: tvSymbol, displayMode: "regular", width: "100%", height: "100%", locale: "en", colorTheme: "dark", isTransparent: true }}
                    />
                </div>
            </section>

            <p className="text-xs text-gray-500">
                Market data and news by TradingView. Data may be delayed. Not financial advice.
            </p>
        </div>
    );
};

export default StockPage;
