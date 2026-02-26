import { create } from "zustand";
import { stocks as allStocksData } from "../data/stockData";

import type { Stock } from "../types/stock.types";
interface WatchList{
    id:string,
    name:string,
    stocks:Stock[],
}
interface StockStore {

    allStocks: Stock[],
    watchLists: WatchList[],

    // adding and removing from watchlist actions
    createWatchList:(name:string)=>void,
    addToWatchList: (stock: Stock,id:string) => void,
    removeFromWatchList: (stockId: string,listId:string) => void,
}

export const useStockStore = create<StockStore>(function (set) {
    return {
        allStocks: allStocksData,
        watchLists: [{id:'default',name:'WatchList',stocks:[]}],
        createWatchList:function(name){
            set(function(state){
                return{
                    watchLists:[...state.watchLists,
                        {id:Date.now().toString(),name,stocks:[]}
                    ]
                };
            })
        },
        addToWatchList: function (stock,id) {
            set((function(state){
               
                const newLists=state.watchLists.map(function(lists){
                    if(lists.id===id){
                        // one stock only present in 1 one watchlist
                        const alreadyIn=lists.stocks.some(function(s){
                            return s.id===stock.id;
                        });
                        if(alreadyIn) return lists;

                        return {...lists,stock:[...lists.stocks,stock]};
                    }
                    return lists;
                })


                return {watchLists:newLists};
            }))
        },
        removeFromWatchList: function (stockId,listId) {
            set(function(state){
                const newLists=state.watchLists.map(function(lists){
                    if(lists.id===listId){
                        return{
                            ...lists,
                            stocks:lists.stocks.filter(function(s){
                                return s.id !== stockId;
                            })
                        }
                    }
                    return lists;
                })
                return {watchLists:newLists};
            })
        },
            
    }
})