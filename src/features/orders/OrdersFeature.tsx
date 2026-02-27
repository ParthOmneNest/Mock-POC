import React from 'react';
import { DataTable } from '../../components/DataTable';
import { useOrderStore } from '../../store/useOrderStore';
import type { Order } from '../../types/stock.types';

export const OrdersFeature: React.FC = () => {
    const { orders, cancelOrder } = useOrderStore();

    const openOrders = orders.filter(o => o.status === 'OPEN');
    const completedOrders = orders.filter(o => o.status !== 'OPEN');

    const renderStatus = (status: string) => {
        let color = '#6B7280';
        if (status === 'EXECUTED') color = '#10B981';
        if (status === 'CANCELLED') color = '#EF4444';
        if (status === 'OPEN') color = '#3B82F6';

        return (
            <span style={{ 
                color, 
                fontWeight: 'bold', 
                fontSize: '12px',
                padding: '4px 8px',
                backgroundColor: color + '1A',
                borderRadius: '9999px'
            }}>
                {status}
            </span>
        );
    };

    return (
        <div style={{ padding: '24px', backgroundColor: '#F9FAFB' }}>
            <header style={{ marginBottom: '32px' }}>
                <h1 style={{ color: '#1E3A8A', fontSize: '28px', fontWeight: 'bold', margin: 0 }}>Orders</h1>
                <p style={{ color: '#6B7280', marginTop: '8px' }}>Track your pending and completed trades</p>
            </header>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                {/* Open Orders Section */}
                <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '12px', boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1)' }}>
                    <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#1E3A8A', marginBottom: '20px' }}>Open Orders</h2>
                    <DataTable<Order>
                        data={openOrders}
                        rowKey="id"
                        filterKey="symbol"
                        pageSize={5}
                        columns={[
                            { key: 'timestamp', header: 'Time', render: (val) => new Date(val as number).toLocaleTimeString() },
                            { key: 'symbol', header: 'Symbol', render: (val) => <span style={{ fontWeight: 600 }}>{val as string}</span> },
                            { key: 'type', header: 'Type', render: (val) => <span style={{ color: val === 'BUY' ? '#10B981' : '#EF4444' }}>{val as string}</span> },
                            { key: 'qty', header: 'Qty' },
                            { key: 'price', header: 'Limit Price', render: (val) => `$${(val as number).toFixed(2)}` },
                            { key: 'status', header: 'Status', render: (val) => renderStatus(val as string) },
                            { 
                                key: 'id', 
                                header: 'Actions', 
                                render: (val) => (
                                    <button 
                                        onClick={() => cancelOrder(val as string)}
                                        style={{ color: '#EF4444', border: 'none', background: 'none', cursor: 'pointer', fontSize: '13px' }}
                                    >
                                        Cancel
                                    </button>
                                ) 
                            }
                        ]}
                    />
                    {openOrders.length === 0 && <p style={{ textAlign: 'center', color: '#6B7280', padding: '20px' }}>No pending orders</p>}
                </div>

                {/* History Section */}
                <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '12px', boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1)' }}>
                    <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', marginBottom: '20px' }}>Order History</h2>
                    <DataTable<Order>
                        data={completedOrders}
                        rowKey="id"
                        filterKey="symbol"
                        pageSize={10}
                        columns={[
                            { key: 'timestamp', header: 'Time', render: (val) => new Date(val as number).toLocaleTimeString() },
                            { key: 'symbol', header: 'Symbol' },
                            { key: 'type', header: 'Type' },
                            { key: 'qty', header: 'Qty' },
                            { key: 'price', header: 'Exec Price', render: (val) => `$${(val as number).toFixed(2)}` },
                            { key: 'status', header: 'Status', render: (val) => renderStatus(val as string) }
                        ]}
                    />
                </div>
            </div>
        </div>
    );
};
