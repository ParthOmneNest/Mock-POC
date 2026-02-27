import { create } from "zustand";
import type { Order } from "../types/stock.types";

interface OrderModalStore {
    executedOrder: Order | null;
    showConfirmation: boolean;
    openConfirmation: (order: Order) => void;
    closeConfirmation: () => void;
}

export const useOrderModalStore = create<OrderModalStore>((set) => ({
    executedOrder: null,
    showConfirmation: false,
    openConfirmation: (order) => set({ executedOrder: order, showConfirmation: true }),
    closeConfirmation: () => set({ executedOrder: null, showConfirmation: false }),
}));
