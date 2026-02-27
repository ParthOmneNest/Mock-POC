import { useState } from "react";
import { useBuyModalStore } from "../store/useBuyModalStore";
import { useOrderModalStore } from "../store/useOrderModalStore";
import { useOrderStore } from "../store/useOrderStore";

export const BuyModal: React.FC = () => {
    const { activeStock, closeBuyModal } = useBuyModalStore();

    const [qty, setQty] = useState<number>(1);
    const [buyType, setBuyType] = useState<'MARKET' | 'LIMIT'>('MARKET');
    const [limitPrice, setLimitPrice] = useState<number>(activeStock?.price || 0);

    const { placeOrder } = useOrderStore();
    const { openConfirmation } = useOrderModalStore();

    if (!activeStock) return null;

    const handleBuy = () => {
        const order = placeOrder(
            activeStock, 
            qty, 
            'BUY', 
            buyType, 
            buyType === 'LIMIT' ? limitPrice : undefined
        );
        openConfirmation(order);
        closeBuyModal();
    }

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999]">
            <div className="bg-white p-5 border-2 border-black w-[300px]">
                <div className="mb-4">
                    <div className="font-bold text-lg">{activeStock.symbol}</div>
                    <div className="text-xs">Current Price: ${activeStock.price}</div>
                </div>

                <div className="flex mb-2.5 gap-1.5">
                    <button
                        onClick={() => setBuyType('MARKET')}
                        className={`flex-1 p-1.5 cursor-pointer border ${
                            buyType === 'MARKET' ? 'bg-black text-white border-black' : 'bg-white text-black border-black'
                        }`}
                    >Market</button>
                    <button
                        onClick={() => setBuyType('LIMIT')}
                        className={`flex-1 p-1.5 cursor-pointer border ${
                            buyType === 'LIMIT' ? 'bg-black text-white border-black' : 'bg-white text-black border-black'
                        }`}
                    >Limit</button>
                </div>

                <div className="mb-2.5">
                    <label className="text-[11px] block text-gray-600">QTY</label>
                    <input
                        type="number"
                        value={qty}
                        onChange={(e) => setQty(Number(e.target.value))}
                        className="w-full p-1.5 border border-black outline-none"
                    />
                </div>
                <div className="mb-2.5">
                    <label className="text-[11px] block text-gray-600">PRICE</label>
                    <input
                        type="number"
                        disabled={buyType === 'MARKET'}
                        value={buyType === 'MARKET' ? activeStock.price : limitPrice}
                        onChange={(e) => setLimitPrice(Number(e.target.value))}
                        className={`w-full p-1.5 border border-black outline-none ${
                            buyType === 'MARKET' ? 'bg-gray-100 text-gray-500' : 'bg-white'
                        }`}
                    />
                </div>

                {/* close and buy button */}
                <div className="flex gap-2.5 mt-4">
                    <button 
                        onClick={closeBuyModal} 
                        className="flex-1 cursor-pointer bg-white border border-black p-2 rounded hover:bg-gray-50 transition-colors"
                    >
                        Close
                    </button>
                    <button 
                        className="flex-1 bg-emerald-500 text-white rounded p-2 text-sm font-semibold cursor-pointer border-none hover:bg-emerald-600 transition-colors"
                        onClick={handleBuy}
                    >
                        BUY
                    </button>
                </div>
            </div>
        </div>
    )
}
