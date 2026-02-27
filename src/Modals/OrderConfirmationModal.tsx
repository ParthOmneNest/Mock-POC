import React from 'react';
import { useOrderModalStore } from '../store/useOrderModalStore';

export const OrderConfirmationModal: React.FC = () => {
    const { executedOrder, showConfirmation, closeConfirmation } = useOrderModalStore();

    if (!showConfirmation || !executedOrder) return null;

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[10000] backdrop-blur-sm">
            <div className="bg-white p-8 rounded-2xl w-[360px] text-center shadow-2xl">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5 text-green-800 text-3xl">
                    ✓
                </div>
                
                <h2 className="m-0 mb-2 text-gray-900 text-2xl font-bold">Order Placed!</h2>
                <p className="text-gray-500 m-0 mb-6">
                    Your {executedOrder.executionType} {executedOrder.type} order for {executedOrder.symbol} has been placed successfully.
                </p>

                <div className="bg-gray-100 p-4 rounded-xl mb-6 text-left">
                    <div className="flex justify-between mb-2">
                        <span className="text-gray-500">Quantity</span>
                        <span className="font-bold">{executedOrder.qty}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-500">Price</span>
                        <span className="font-bold">${executedOrder.price.toFixed(2)}</span>
                    </div>
                </div>

                <button 
                    onClick={closeConfirmation}
                    className="w-full bg-gray-900 text-white p-3 rounded-lg font-semibold cursor-pointer transition-colors hover:bg-gray-700 border-none"
                >
                    Done
                </button>
            </div>
        </div>
    );
};
