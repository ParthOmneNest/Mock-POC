import React from 'react';
import { StockCard } from "./StockCard";

import { BuyModal } from '../Modals/BuyModal';
import { useBuyModalStore } from '../store/useBuyModalStore';
import { useStockStore } from "../store/useStockStore";
import { CreateWatchListForm } from './CreateWatchListForm';
import { WatchlistDisplay } from './WatchListDisplay';


export const StockList: React.FC = () => {
    const allStocks = useStockStore(s => s.allStocks);
    const openBuyModal = useBuyModalStore(s => s.openBuyModal);

    return (
        <div className="p-6">
            <div className="mb-10 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <h2 className="text-xl font-bold text-gray-800 mb-4 border-l-4 border-blue-500 pl-3">WatchList Management</h2>
                <CreateWatchListForm />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {allStocks.slice(0, 6).map(function (stock) {
                    return (
                        <StockCard key={stock.id} stock={stock}
                            onBuy={() => openBuyModal(stock)} />
                    );
                })}
            </div>
            
            <BuyModal />
            <WatchlistDisplay />
        </div>
    );
}
