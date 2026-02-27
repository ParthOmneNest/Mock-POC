import React from 'react';
import { DataTable } from '../../components/DataTable';
import { useOrderStore } from '../../store/useOrderStore';
import type { Order } from '../../types/stock.types';

export const OrdersFeature: React.FC = () => {
    const { orders, cancelOrder } = useOrderStore();

    const openOrders = orders.filter(o => o.status === 'OPEN');
    const completedOrders = orders.filter(o => o.status !== 'OPEN').sort((a,b) => b.timestamp - a.timestamp);

    const renderStatus = (status: string) => {
        let classes = 'bg-gray-100 text-gray-600';
        if (status === 'EXECUTED') classes = 'bg-emerald-100 text-emerald-600';
        if (status === 'CANCELLED') classes = 'bg-rose-100 text-rose-600';
        if (status === 'OPEN') classes = 'bg-sky-100 text-sky-600';

        return (
            <span className={`inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${classes}`}>
                {status}
            </span>
        );
    };

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            <header className="mb-8">
                <h1 className="text-blue-900 text-3xl font-bold m-0">Orders</h1>
                <p className="text-gray-500 mt-2">Track your pending and completed trades</p>
            </header>

            <div className="flex flex-col gap-8">
                {/* Open Orders Section */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h2 className="text-xl font-semibold text-blue-900 mb-5">Open Orders</h2>
                    <DataTable<Order>
                        data={openOrders}
                        rowKey="id"
                        filterKey="symbol"
                        pageSize={5}
                        columns={[
                            { key: 'timestamp', header: 'Time', render: (val) => new Date(val as number).toLocaleTimeString() },
                            { key: 'symbol', header: 'Symbol', render: (val) => <span className="font-bold text-gray-900">{val as string}</span> },
                            { key: 'type', header: 'Type', render: (val) => <span className={`font-semibold ${val === 'BUY' ? 'text-emerald-600' : 'text-rose-600'}`}>{val as string}</span> },
                            { key: 'qty', header: 'Qty' },
                            { key: 'price', header: 'Limit Price', render: (val) => `$${(val as number).toFixed(2)}` },
                            { key: 'status', header: 'Status', render: (val) => renderStatus(val as string) },
                            { 
                                key: 'id', 
                                header: 'Actions', 
                                render: (val) => (
                                    <button 
                                        onClick={() => cancelOrder(val as string)}
                                        className="text-rose-500 bg-transparent cursor-pointer text-sm font-semibold hover:text-rose-700 transition-colors uppercase border-none"
                                    >
                                        Cancel
                                    </button>
                                ) 
                            }
                        ]}
                    />
                    {openOrders.length === 0 && <p className="text-center text-gray-400 py-10 font-medium">No pending orders found</p>}
                </div>

                {/* History Section */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h2 className="text-xl font-semibold text-gray-900 mb-5">Order History</h2>
                    <DataTable<Order>
                        data={completedOrders}
                        rowKey="id"
                        filterKey="symbol"
                        pageSize={10}
                        columns={[
                            { key: 'timestamp', header: 'Time', render: (val) => new Date(val as number).toLocaleTimeString() },
                            { key: 'symbol', header: 'Symbol', render: (val) => <span className="font-semibold">{val as string}</span> },
                            { key: 'type', header: 'Type', render: (val) => <span className={`font-medium ${val === 'BUY' ? 'text-emerald-600' : 'text-rose-600'}`}>{val as string}</span> },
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
