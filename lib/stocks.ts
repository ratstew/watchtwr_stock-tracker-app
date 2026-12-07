// Sample data for the search page. Review and edit freely.
// To add a stock, add a new line. Sector names are free text.

export type Stock = {
    symbol: string;
    name: string;
    sector: string;
    exchange: string;
};

const EXCHANGE = "Nasdaq Stockholm";

export const STOCKS: Stock[] = [
    { symbol: "ABB", name: "ABB Ltd", sector: "Industrials", exchange: EXCHANGE },
    { symbol: "ALFA", name: "Alfa Laval", sector: "Industrials", exchange: EXCHANGE },
    { symbol: "ASSA_B", name: "ASSA ABLOY B", sector: "Industrials", exchange: EXCHANGE },
    { symbol: "ATCO_A", name: "Atlas Copco A", sector: "Industrials", exchange: EXCHANGE },
    { symbol: "AZN", name: "AstraZeneca", sector: "Health Technology", exchange: EXCHANGE },
    { symbol: "CHEMM", name: "ChemoMetec", sector: "Health Technology", exchange: "Nasdaq Copenhagen" },
    { symbol: "BOL", name: "Boliden", sector: "Materials", exchange: EXCHANGE },
    { symbol: "ELUX_B", name: "Electrolux B", sector: "Consumer Durables", exchange: EXCHANGE },
    { symbol: "EPI_A", name: "Epiroc A", sector: "Industrials", exchange: EXCHANGE },
    { symbol: "EQT", name: "EQT", sector: "Finance", exchange: EXCHANGE },
    { symbol: "ERIC_B", name: "Ericsson B", sector: "Technology", exchange: EXCHANGE },
    { symbol: "ESSITY_B", name: "Essity B", sector: "Consumer Goods", exchange: EXCHANGE },
    { symbol: "EVO", name: "Evolution", sector: "Consumer Services", exchange: EXCHANGE },
    { symbol: "HM_B", name: "H&M B", sector: "Retail", exchange: EXCHANGE },
    { symbol: "HEXA_B", name: "Hexagon B", sector: "Technology", exchange: EXCHANGE },
    { symbol: "INDU_C", name: "Industrivärden C", sector: "Finance", exchange: EXCHANGE },
    { symbol: "INVE_B", name: "Investor B", sector: "Finance", exchange: EXCHANGE },
    { symbol: "NDA_SE", name: "Nordea Bank", sector: "Finance", exchange: EXCHANGE },
    { symbol: "NIBE_B", name: "NIBE Industrier B", sector: "Industrials", exchange: EXCHANGE },
    { symbol: "PLTR", name: "Palantir Technologies", sector: "Technology", exchange: "Nasdaq" },
    { symbol: "SAAB_B", name: "Saab B", sector: "Aerospace & Defense", exchange: EXCHANGE },
    { symbol: "SAND", name: "Sandvik", sector: "Industrials", exchange: EXCHANGE },
    { symbol: "SEB_A", name: "SEB A", sector: "Finance", exchange: EXCHANGE },
    { symbol: "SHB_A", name: "Handelsbanken A", sector: "Finance", exchange: EXCHANGE },
    { symbol: "SKA_B", name: "Skanska B", sector: "Construction", exchange: EXCHANGE },
    { symbol: "SKF_B", name: "SKF B", sector: "Industrials", exchange: EXCHANGE },
    { symbol: "SWED_A", name: "Swedbank A", sector: "Finance", exchange: EXCHANGE },
    { symbol: "TEL2_B", name: "Tele2 B", sector: "Communications", exchange: EXCHANGE },
    { symbol: "TELIA", name: "Telia Company", sector: "Communications", exchange: EXCHANGE },
    { symbol: "VOLV_B", name: "Volvo B", sector: "Industrials", exchange: EXCHANGE },
];

// TradingView needs the exchange prefix, e.g. OMXSTO:VOLV_B. Verify new symbols in TradingView.
const TRADINGVIEW_PREFIX: Record<string, string> = {
    "Nasdaq Stockholm": "OMXSTO",
    "Nasdaq Copenhagen": "OMXCOP",
    "Nasdaq": "NASDAQ",
};

export const getStock = (symbol: string) => STOCKS.find((stock) => stock.symbol === symbol);

export const getTradingViewSymbol = ({ symbol, exchange }: Stock) => {
    const prefix = TRADINGVIEW_PREFIX[exchange];
    return prefix ? `${prefix}:${symbol}` : symbol;
};
