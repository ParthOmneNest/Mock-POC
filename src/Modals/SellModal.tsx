import React, { useState } from "react";
import { useHoldingStore } from "../store/useHoldingStore";
import { useOrderModalStore } from "../store/useOrderModalStore";
import { useOrderStore } from "../store/useOrderStore";
import { useSellModalStore } from "../store/useSellModalStore";

export const SellModal: React.FC = () => {
    const { activeStock, closeSellModal } = useSellModalStore();
    const { placeOrder } = useOrderStore();
    const { openConfirmation } = useOrderModalStore();
    const { allHoldings } = useHoldingStore();

    const [qty, setQty] = useState<number>(1);
    const [sellType, setSellType] = useState<'MARKET' | 'LIMIT'>('MARKET');
    const [limitPrice, setLimitPrice] = useState<number>(activeStock?.price || 0);

    if (!activeStock) return null;

    const currentHolding = allHoldings.find(h => h.symbol === activeStock.symbol);
    const maxQty = currentHolding?.qty || 0;

    const handleSell = () => {
        if (qty > maxQty) {
            window.alert(`You only have ${maxQty} shares of ${activeStock.symbol}`);
            return;
        }

        const order = placeOrder(
            activeStock,
            qty,
            'SELL',
            sellType,
            sellType === 'LIMIT' ? limitPrice : undefined
        );
        openConfirmation(order);
        closeSellModal();
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999]">
            <div className="bg-white p-5 border-2 border-black w-[300px]">
                <div className="mb-4">
                    <div className="font-bold text-lg text-red-500">SELL {activeStock.symbol}</div>
                    <div className="text-xs text-gray-600">Balance: {maxQty} shares</div>
                    <div className="text-xs text-gray-600">Market Price: ${activeStock.price}</div>
                </div>

                <div className="flex mb-2.5 gap-1.5">
                    <button
                        onClick={() => setSellType('MARKET')}
                        className={`flex-1 p-1.5 cursor-pointer border ${
                            sellType === 'MARKET' ? 'bg-red-500 text-white border-red-500' : 'bg-white text-black border-black'
                        }`}
                    >Market</button>
                    <button
                        onClick={() => setSellType('LIMIT')}
                        className={`flex-1 p-1.5 cursor-pointer border ${
                            sellType === 'LIMIT' ? 'bg-red-500 text-white border-red-500' : 'bg-white text-black border-black'
                        }`}
                    >Limit</button>
                </div>

                <div className="mb-2.5">
                    <label className="text-[11px] block text-gray-600">QTY</label>
                    <input
                        type="number"
                        value={qty}
                        max={maxQty}
                        min={1}
                        onChange={(e) => setQty(Number(e.target.value))}
                        className="w-full p-1.5 border border-black outline-none"
                    />
                </div>
                <div className="mb-2.5">
                    <label className="text-[11px] block text-gray-600">PRICE</label>
                    <input
                        type="number"
                        disabled={sellType === 'MARKET'}
                        value={sellType === 'MARKET' ? activeStock.price : limitPrice}
                        onChange={(e) => setLimitPrice(Number(e.target.value))}
                        className={`w-full p-1.5 border border-black outline-none ${
                            sellType === 'MARKET' ? 'bg-gray-100 text-gray-500' : 'bg-white'
                        }`}
                    />
                </div>

                <div className="flex gap-2.5 mt-4">
                    <button 
                        onClick={closeSellModal} 
                        className="flex-1 cursor-pointer bg-white border border-black p-2 rounded hover:bg-gray-50 transition-colors"
                    >
                        Close
                    </button>
                    <button 
                        className="flex-1 bg-red-500 text-white rounded p-2 text-sm font-semibold cursor-pointer border-none hover:bg-red-600 disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors"
                        onClick={handleSell}
                        disabled={maxQty === 0}
                    >
                        SELL
                    </button>
                </div>
            </div>
        </div>
    );
};
