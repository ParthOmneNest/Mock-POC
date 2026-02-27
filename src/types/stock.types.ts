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

export type OrderType = 'BUY' | 'SELL';
export type OrderExecutionType = 'MARKET' | 'LIMIT';
export type OrderStatus = 'OPEN' | 'EXECUTED' | 'CANCELLED';

export interface Order {
    id: string;
    stockId: string;
    symbol: string;
    qty: number;
    price: number; // For LIMIT: requested price, For MARKET: execution price (initially CMP)
    type: OrderType;
    executionType: OrderExecutionType;
    status: OrderStatus;
    timestamp: number;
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