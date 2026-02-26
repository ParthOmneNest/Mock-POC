import { create } from "zustand";
import { holdings } from "../data/stockData";
import type { Holding } from "../types/stock.types";

interface HoldingStore {
  allHoldings: Holding[];
  
  // Basic functionality
  updateHoldings: (newHoldings: Holding[]) => void;
}

export const useHoldingStore = create<HoldingStore>((set) => ({
  allHoldings: holdings,
  updateHoldings: (newHoldings) => set({ allHoldings: newHoldings }),
}));
