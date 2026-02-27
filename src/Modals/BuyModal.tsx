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
        <div style={{
            position: 'fixed', top: 0,
            left: 0,
            right: 0,
            bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            zIndex: 9999
        }}>

            <div style={{ backgroundColor: 'white', padding: '20px', border: '2px solid black', width: '300px' }}>

                <div style={{ marginBottom: '15px' }}>
                    <div style={{ fontWeight: 'bold', fontSize: '18px' }}>{activeStock.symbol}</div>
                    <div style={{ fontSize: '12px' }}>Current Price: ${activeStock.price}</div>
                </div>

                <div style={{ display: 'flex', marginBottom: '10px', gap: '5px' }}>
                    <button
                        onClick={() => setBuyType('MARKET')}
                        style={{
                            flex: 1, padding: '5px', cursor: 'pointer',
                            background: buyType === 'MARKET' ? '#000' : '#fff',
                            color: buyType === 'MARKET' ? '#fff' : '#000'
                        }}
                    >Market</button>
                    <button
                        onClick={() => setBuyType('LIMIT')}
                        style={{
                            flex: 1, padding: '5px', cursor: 'pointer',
                            background: buyType === 'LIMIT' ? '#000' : '#fff',
                            color: buyType === 'LIMIT' ? '#fff' : '#000'
                        }}
                    >Limit</button>
                </div>

                <div style={{ marginBottom: '10px' }}>
                    <label style={{ fontSize: '11px', display: 'block' }}>QTY</label>
                    <input
                        type="number"
                        value={qty}
                        onChange={(e) => setQty(Number(e.target.value))}
                        style={{ width: '100%', padding: '5px', border: '1px solid #000' }}
                    />
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label style={{ fontSize: '11px', display: 'block' }}>PRICE</label>
                    <input
                        type="number"
                        disabled={buyType === 'MARKET'}
                        value={buyType === 'MARKET' ? activeStock.price : limitPrice}
                        onChange={(e) => setLimitPrice(Number(e.target.value))}
                        style={{
                            width: '100%', padding: '5px', border: '1px solid #000',
                            backgroundColor: buyType === 'MARKET' ? '#f0f0f0' : '#fff'
                        }}
                    />
                </div>

                {/* close and buy button */}
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button onClick={closeBuyModal} style={{ flex: 1, cursor: 'pointer' }}>Close</button>
                    <button style={{
                        flex: 1,
                        backgroundColor: '#10b981',
                        color: 'white',
                        borderRadius: '4px',
                        padding: '10px 20px',
                        fontSize: '14px',
                        cursor: 'pointer',
                    }}
                        onClick={handleBuy}
                    >
                        BUY
                    </button>
                </div>
            </div>

        </div>
    )
}