import React, { useState } from 'react';
import { StockCard } from "./StockCard";

import { useStockStore } from "../store/useStockStore";
import { CreateWatchListForm } from './CreateWatchListForm';
import { WatchlistDisplay } from './WatchListDisplay';
import { BuyModal } from '../Modals/BuyModal';
import { useBuyModalStore } from '../store/useBuyModalStore';


export const StockList: React.FC= () => {
    const allStocks = useStockStore(s => s.allStocks);

    const openBuyModal=useBuyModalStore(s=>s.openBuyModal)

    return (
        <div style={{ padding: '20px' }}>
            <div>
                <h2>WatchList Management</h2>
                <CreateWatchListForm />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 24 }}>
                {allStocks.slice(0, 6).map(function (stock) {
                    return (
                        <StockCard key={stock.id} stock={stock}
                        onBuy={()=>openBuyModal(stock)} />
                    );
                })}
            </div>
                    <BuyModal/>
               
            <WatchlistDisplay/>
        </div>
    )
}