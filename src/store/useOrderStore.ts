import { create } from "zustand";
import type { Order, OrderExecutionType, OrderType, Stock } from "../types/stock.types";

interface OrderStore {
    orders: Order[];
    placeOrder: (stock: Stock, qty: number, type: OrderType, executionType: OrderExecutionType, price?: number) => Order;
    executeOrder: (orderId: string, executionPrice: number) => void;
    cancelOrder: (orderId: string) => void;
}

export const useOrderStore = create<OrderStore>((set) => ({
    orders: [],
    placeOrder: (stock, qty, type, executionType, price) => {
        const newOrder: Order = {
            id: `ORD-${Date.now()}`,
            stockId: stock.id,
            symbol: stock.symbol,
            qty,
            price: executionType === 'MARKET' ? stock.price : (price || stock.price),
            type,
            executionType,
            status: 'OPEN',
            timestamp: Date.now(),
        };
        
        set((state) => ({
            orders: [newOrder, ...state.orders]
        }));
        
        return newOrder;
    },
    executeOrder: (orderId, executionPrice) => {
        set((state) => ({
            orders: state.orders.map(o => 
                o.id === orderId 
                    ? { ...o, status: 'EXECUTED' as const, price: executionPrice } 
                    : o
            )
        }));
    },
    cancelOrder: (orderId) => {
        set((state) => ({
            orders: state.orders.map(o => 
                o.id === orderId ? { ...o, status: 'CANCELLED' as const } : o
            )
        }));
    },
}));
