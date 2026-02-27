import React from 'react';
import { useOrderModalStore } from '../store/useOrderModalStore';

export const OrderConfirmationModal: React.FC = () => {
    const { executedOrder, showConfirmation, closeConfirmation } = useOrderModalStore();

    if (!showConfirmation || !executedOrder) return null;

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex',
            alignItems: 'center', justifyContent: 'center', zIndex: 10000,
            backdropFilter: 'blur(4px)'
        }}>
            <div style={{
                backgroundColor: 'white',
                padding: '32px',
                borderRadius: '16px',
                width: '360px',
                textAlign: 'center',
                boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)'
            }}>
                <div style={{
                    width: '64px',
                    height: '64px',
                    backgroundColor: '#DCFCE7',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 20px',
                    color: '#166534',
                    fontSize: '32px'
                }}>
                    ✓
                </div>
                
                <h2 style={{ margin: '0 0 8px 0', color: '#111827', fontSize: '24px' }}>Order Placed!</h2>
                <p style={{ color: '#6B7280', margin: '0 0 24px 0' }}>
                    Your {executedOrder.executionType} {executedOrder.type} order for {executedOrder.symbol} has been placed successfully.
                </p>

                <div style={{ 
                    backgroundColor: '#F3F4F6', 
                    padding: '16px', 
                    borderRadius: '12px', 
                    marginBottom: '24px',
                    textAlign: 'left'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span style={{ color: '#6B7280' }}>Quantity</span>
                        <span style={{ fontWeight: 'bold' }}>{executedOrder.qty}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: '#6B7280' }}>Price</span>
                        <span style={{ fontWeight: 'bold' }}>${executedOrder.price.toFixed(2)}</span>
                    </div>
                </div>

                <button 
                    onClick={closeConfirmation}
                    style={{
                        width: '100%',
                        backgroundColor: '#111827',
                        color: 'white',
                        padding: '12px',
                        borderRadius: '8px',
                        border: 'none',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'background-color 0.2s'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#374151'}
                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#111827'}
                >
                    Done
                </button>
            </div>
        </div>
    );
};
