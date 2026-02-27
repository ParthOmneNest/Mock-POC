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
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex',
            alignItems: 'center', justifyContent: 'center', zIndex: 9999
        }}>
            <div style={{ backgroundColor: 'white', padding: '20px', border: '2px solid black', width: '300px' }}>
                <div style={{ marginBottom: '15px' }}>
                    <div style={{ fontWeight: 'bold', fontSize: '18px', color: '#ef4444' }}>SELL {activeStock.symbol}</div>
                    <div style={{ fontSize: '12px' }}>Balance: {maxQty} shares</div>
                    <div style={{ fontSize: '12px' }}>Market Price: ${activeStock.price}</div>
                </div>

                <div style={{ display: 'flex', marginBottom: '10px', gap: '5px' }}>
                    <button
                        onClick={() => setSellType('MARKET')}
                        style={{
                            flex: 1, padding: '5px', cursor: 'pointer',
                            background: sellType === 'MARKET' ? '#ef4444' : '#fff',
                            color: sellType === 'MARKET' ? '#fff' : '#000'
                        }}
                    >Market</button>
                    <button
                        onClick={() => setSellType('LIMIT')}
                        style={{
                            flex: 1, padding: '5px', cursor: 'pointer',
                            background: sellType === 'LIMIT' ? '#ef4444' : '#fff',
                            color: sellType === 'LIMIT' ? '#fff' : '#000'
                        }}
                    >Limit</button>
                </div>

                <div style={{ marginBottom: '10px' }}>
                    <label style={{ fontSize: '11px', display: 'block' }}>QTY</label>
                    <input
                        type="number"
                        value={qty}
                        max={maxQty}
                        min={1}
                        onChange={(e) => setQty(Number(e.target.value))}
                        style={{ width: '100%', padding: '5px', border: '1px solid #000' }}
                    />
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label style={{ fontSize: '11px', display: 'block' }}>PRICE</label>
                    <input
                        type="number"
                        disabled={sellType === 'MARKET'}
                        value={sellType === 'MARKET' ? activeStock.price : limitPrice}
                        onChange={(e) => setLimitPrice(Number(e.target.value))}
                        style={{
                            width: '100%', padding: '5px', border: '1px solid #000',
                            backgroundColor: sellType === 'MARKET' ? '#f0f0f0' : '#fff'
                        }}
                    />
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                    <button onClick={closeSellModal} style={{ flex: 1, cursor: 'pointer' }}>Close</button>
                    <button style={{
                        flex: 1, backgroundColor: '#ef4444', color: 'white',
                        borderRadius: '4px', padding: '10px 20px',
                        fontSize: '14px', cursor: 'pointer', border: 'none'
                    }}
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
