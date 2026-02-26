export interface Stock {
    id: string;
    symbol: string;
    name: string;
    price: number;
    change: number;
    changePct: number;
    volume: number;
    marketCap: number;
    sector: string;
}

export interface Holding {
    id: string;
    symbol: string;
    qty: number;
    avgPrice: number;
    ltp: number; // Last Traded Price
    currentValue: number;
    investedValue: number;
    pnl: number;
    pnlPct: number;
}