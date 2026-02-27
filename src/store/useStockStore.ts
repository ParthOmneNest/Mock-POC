import { create } from "zustand";
import { stocks as allStocksData } from "../data/stockData";

import type { Stock } from "../types/stock.types";
interface WatchList {
    id: string,
    name: string,
    stocks: Stock[],
}
interface StockStore {

    allStocks: Stock[],
    watchLists: WatchList[],

    // adding and removing from watchlist actions
    createWatchList: (name: string) => void,
    addToWatchList: (stock: Stock, id: string) => void,
    removeFromWatchList: (stockId: string, listId: string) => void;
    updateStockPrices: (priceUpdates: Record<string, number>) => void;
    renameWatchList: (id: string, newName: string) => void;
    deleteWatchList: (id: string) => void;
}

export const useStockStore = create<StockStore>(function (set) {
    return {
        allStocks: allStocksData,
        watchLists: [{ id: 'default', name: 'WatchList', stocks: [] }],
        createWatchList: function (name) {
            set(function (state) {
                return {
                    watchLists: [...state.watchLists,
                    { id: Date.now().toString(), name, stocks: [] }
                    ]
                };
            })
        },
        addToWatchList: function (stock, id) {
            set((function (state) {

                const newLists = state.watchLists.map(function (lists) {
                    if (lists.id === id) {
                        const alreadyIn = lists.stocks.some(function (s) {
                            return s.id === stock.id;
                        });
                        if (alreadyIn) return lists;

                        return { ...lists, stocks: [...lists.stocks, stock] };
                    }
                    return lists;
                })


                return { watchLists: newLists };
            }))
        },
        removeFromWatchList: function (stockId, listId) {
            set(function (state) {
                const newLists = state.watchLists.map(function (lists) {
                    if (lists.id === listId) {
                        return {
                            ...lists,
                            stocks: lists.stocks.filter(function (s) {
                                return s.id !== stockId;
                            })
                        }
                    }
                    return lists;
                })
                return { watchLists: newLists };
            })
        },
        renameWatchList: function (id, newName) {
            set(function (state) {
                return {
                    watchLists: state.watchLists.map(function (list) {
                        return list.id === id ? { ...list, name: newName } : list;
                    })
                };
            });
        },
        deleteWatchList: function (id) {
            set(function (state) {
                return {
                    watchLists: state.watchLists.filter(function (list) {
                        return list.id !== id;
                    })
                };
            });
        },
        updateStockPrices: (priceUpdates) => 
            set((state) => ({
                allStocks: state.allStocks.map(stock => {
                    const newPrice = priceUpdates[stock.id];
                    if (newPrice !== undefined) {
                        // We use a simplified change calculation for this POC
                        // Assuming the 'change' should reflect latest movement
                        const oldPrice = stock.price;
                        const change = newPrice - oldPrice;
                        const changePct = (change / oldPrice) * 100;
                        return { ...stock, price: newPrice, change, changePct };
                    }
                    return stock;
                })
            })),
    }
})