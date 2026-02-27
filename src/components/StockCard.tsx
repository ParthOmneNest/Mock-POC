import type { Stock } from "../types/stock.types";
import { useStockStore } from "../store/useStockStore";
import { useShallow } from "zustand/shallow";
import { useState } from "react";
interface StockCardProps {
    stock: Stock;
    onBuy:(stock:Stock)=>void
}
export const StockCard: React.FC<StockCardProps> = ({ stock,onBuy }) => {
    const { watchLists, addToWatchList, removeFromWatchList } = useStockStore(
        useShallow((state) => ({
            watchLists: state.watchLists,
            addToWatchList: state.addToWatchList,
            removeFromWatchList: state.removeFromWatchList,
            // _listVersion: state.watchList.length,
        }))
    )
    const isPositive = stock.change >= 0;

    const [showOptions, setShowOptions] = useState(false);
    return (
        <div style={{ border: '2px solid black' }}>
            <button
                onClick={function (e) {
                    e.stopPropagation(),
                        setShowOptions(!showOptions)
                }}
            >
                {showOptions ? 'Close Menu.' : 'Add To WatchList'}
            </button>

            {showOptions &&
                <div>
                    {watchLists.map(function (lists) {
                        const isAdded = lists.stocks.some(function (s) {
                            return s.id === stock.id
                        })

                        return (
                            <div key={lists.id}>
                                <button
                                    onClick={function (e) {
                                        e.stopPropagation();
                                        if (isAdded) {
                                            removeFromWatchList(stock.id, lists.id)
                                        } else {
                                            addToWatchList(stock, lists.id)
                                        }
                                    }}>
                                    {isAdded ? `Remove from  ${lists.name}` : `Add to ${lists.name} `}
                                </button>
                            </div>
                        )
                    })}
                </div>
            }


            {/* ── Existing card content — completely unchanged ───────────── */}
            <h3 style={{ margin: '0 0 8px 0', paddingRight: 80 }}>
                {/* paddingRight: 80 stops the title overlapping the compare button */}
                {stock.symbol} - {stock.name}
            </h3>

            <p style={{ margin: '4px 0' }}>
                Price: ${stock.price.toFixed(2)}
            </p>

            <p style={{ margin: '4px 0', color: isPositive ? 'green' : 'red' }}>
                {isPositive ? '+' : ''}{stock.change.toFixed(2)}
                ({stock.changePct.toFixed(2)}%)
            </p>

            <small style={{ color: '#6B7280' }}>
                Sector: {stock.sector}
            </small>
            <div style={{
                display: 'flex',
                gap: '12px',
                padding: '10px',
                width: '100%',
                maxWidth: '300px' // Limits width like a trading sidebar
            }}>
                <button style={{
                    flex: 1,
                    backgroundColor: '#10b981', 
                    color: 'white',
                    borderRadius: '4px',
                    padding: '10px 20px',
                    fontSize: '14px',
                    cursor: 'pointer',
                }}
                onClick={()=>onBuy(stock)}
                >
                    BUY
                </button>

                <button style={{
                    flex: 1,
                    backgroundColor: '#ef4444', 
                    color: 'white',
                    borderRadius: '4px',
                    padding: '10px 20px',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer',
                }}
                onClick={()=>window.alert(`Order placed: Selling ${stock.symbol} `)}
                >
                    SELL
                </button>
            </div>
        </div>
    )

}