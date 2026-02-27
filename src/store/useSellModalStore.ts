import { create } from "zustand";
import type { Stock } from "../types/stock.types";

interface SellModalStore {
    activeStock: Stock | null;
    openSellModal: (stock: Stock) => void;
    closeSellModal: () => void;
}

export const useSellModalStore = create<SellModalStore>((set) => ({
    activeStock: null,
    openSellModal: (stock) => set({ activeStock: stock }),
    closeSellModal: () => set({ activeStock: null }),
}));
