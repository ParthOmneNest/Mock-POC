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

    const flashStyle: React.CSSProperties = {
        transition: 'all 0.3s ease',
        backgroundColor: priceFlash === 'up' ? '#D1FAE5' : priceFlash === 'down' ? '#FEE2E2' : 'transparent',
        padding: '2px 6px',
        borderRadius: '4px',
        display: 'inline-block'
    };

    return (
        <div style={{ border: '2px solid black', padding: '16px', borderRadius: '8px', backgroundColor: 'white' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <h3 style={{ margin: 0, fontSize: '18px' }}>
                    {stock.symbol}
                </h3>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        setShowOptions(!showOptions);
                    }}
                    style={{ fontSize: '11px', cursor: 'pointer' }}
                >
                    {showOptions ? '× Close' : '+ Watchlist'}
                </button>
            </div>

            {showOptions &&
                <div style={{ 
                    position: 'absolute', 
                    backgroundColor: 'white', 
                    border: '1px solid black', 
                    zIndex: 10,
                    padding: '8px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                }}>
                    {watchLists.map((list) => {
                        const isAdded = list.stocks.some((s) => s.id === stock.id);
                        return (
                            <div key={list.id} style={{ marginBottom: '4px' }}>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        if (isAdded) {
                                            removeFromWatchList(stock.id, list.id);
                                        } else {
                                            addToWatchList(stock, list.id);
                                        }
                                    }}
                                    style={{ width: '100%', textAlign: 'left', cursor: 'pointer', fontSize: '12px' }}
                                >
                                    {isAdded ? `Remove from ${list.name}` : `Add to ${list.name}`}
                                </button>
                            </div>
                        );
                    })}
                </div>
            }

            <div style={{ marginBottom: '12px' }}>
                <div style={{ fontSize: '12px', color: '#6B7280', marginBottom: '4px' }}>{stock.name}</div>
                <span style={flashStyle}>
                    <strong style={{ fontSize: '24px' }}>${stock.price.toFixed(2)}</strong>
                </span>
                <span style={{ 
                    marginLeft: '8px', 
                    color: isPositive ? '#10B981' : '#EF4444',
                    fontSize: '14px',
                    fontWeight: 600
                }}>
                    {isPositive ? '▲' : '▼'} {Math.abs(stock.changePct).toFixed(2)}%
                </span>
            </div>

            <div style={{ marginBottom: '16px' }}>
                <small style={{ color: '#6B7280', display: 'block' }}>Sector: {stock.sector}</small>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
                <button 
                    style={{
                        flex: 1,
                        backgroundColor: '#10b981', 
                        color: 'white',
                        borderRadius: '4px',
                        padding: '10px',
                        fontSize: '14px',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        border: 'none'
                    }}
                    onClick={() => onBuy(stock)}
                >
                    BUY
                </button>

                <button 
                    style={{
                        flex: 1,
                        backgroundColor: '#ef4444', 
                        color: 'white',
                        borderRadius: '4px',
                        padding: '10px',
                        fontSize: '14px',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        border: 'none'
                    }}
                    onClick={() => openSellModal(stock)}
                >
                    SELL
                </button>
            </div>
        </div>
    );
};