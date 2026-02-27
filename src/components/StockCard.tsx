import { useEffect, useRef, useState } from "react";
import { useShallow } from "zustand/shallow";
import { useSellModalStore } from "../store/useSellModalStore";
import { useStockStore } from "../store/useStockStore";
import type { Stock } from "../types/stock.types";

interface StockCardProps {
    stock: Stock;
    onBuy: (stock: Stock) => void;
}

export const StockCard: React.FC<StockCardProps> = ({ stock, onBuy }) => {
    const { watchLists, addToWatchList, removeFromWatchList } = useStockStore(
        useShallow((state) => ({
            watchLists: state.watchLists,
            addToWatchList: state.addToWatchList,
            removeFromWatchList: state.removeFromWatchList,
        }))
    );
    const openSellModal = useSellModalStore(s => s.openSellModal);
    const isPositive = stock.change >= 0;

    const [showOptions, setShowOptions] = useState(false);
    const [priceFlash, setPriceFlash] = useState<'up' | 'down' | null>(null);
    const prevPriceRef = useRef(stock.price);

    useEffect(() => {
        if (stock.price > prevPriceRef.current) {
            setPriceFlash('up');
        } else if (stock.price < prevPriceRef.current) {
            setPriceFlash('down');
        }
        
        prevPriceRef.current = stock.price;

        const timer = setTimeout(() => setPriceFlash(null), 1000);
        return () => clearTimeout(timer);
    }, [stock.price]);

    return (
        <div className="border-2 border-black p-4 rounded-lg bg-white relative">
            <div className="flex justify-between items-start mb-3">
                <h3 className="m-0 text-lg font-bold text-gray-900 border-none">
                    {stock.symbol}
                </h3>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        setShowOptions(!showOptions);
                    }}
                    className="text-[10px] uppercase tracking-wider font-bold cursor-pointer bg-gray-50 border border-gray-200 px-2 py-1 rounded hover:bg-gray-100"
                >
                    {showOptions ? '× Close' : '+ Watchlist'}
                </button>
            </div>

            {showOptions &&
                <div className="absolute top-10 right-4 bg-white border border-gray-200 z-10 p-2 shadow-xl rounded-md min-w-[140px]">
                    {watchLists.map((list) => {
                        const isAdded = list.stocks.some((s) => s.id === stock.id);
                        return (
                            <div key={list.id} className="mb-1">
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        if (isAdded) {
                                            removeFromWatchList(stock.id, list.id);
                                        } else {
                                            addToWatchList(stock, list.id);
                                        }
                                    }}
                                    className="w-full text-left cursor-pointer text-[11px] p-2 hover:bg-gray-50 rounded transition-colors font-medium border-none bg-transparent"
                                >
                                    {isAdded ? `Remove from ${list.name}` : `Add to ${list.name}`}
                                </button>
                            </div>
                        );
                    })}
                </div>
            }

            <div className="mb-3">
                <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-tighter mb-1">{stock.name}</div>
                <div className="flex items-baseline">
                    <span className={`transition-all duration-300 px-1 rounded ${
                        priceFlash === 'up' ? 'bg-emerald-100' : priceFlash === 'down' ? 'bg-rose-100' : 'bg-transparent'
                    }`}>
                        <strong className="text-2xl font-black text-gray-900 border-none">${stock.price.toFixed(2)}</strong>
                    </span>
                    <span className={`ml-2 text-sm font-bold ${isPositive ? 'text-emerald-500' : 'text-rose-500'}`}>
                        {isPositive ? '▲' : '▼'} {Math.abs(stock.changePct).toFixed(2)}%
                    </span>
                </div>
            </div>

            <div className="mb-4">
                <small className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">{stock.sector}</small>
            </div>

            <div className="flex gap-2">
                <button 
                    className="flex-1 bg-emerald-500 text-white rounded p-2.5 text-xs font-black cursor-pointer border-none hover:bg-emerald-600 transition-colors uppercase tracking-widest"
                    onClick={() => onBuy(stock)}
                >
                    BUY
                </button>

                <button 
                    className="flex-1 bg-rose-500 text-white rounded p-2.5 text-xs font-black cursor-pointer border-none hover:bg-rose-600 transition-colors uppercase tracking-widest"
                    onClick={() => openSellModal(stock)}
                >
                    SELL
                </button>
            </div>
        </div>
    );
};
