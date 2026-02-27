import { create } from "zustand";
import type { Stock } from "../types/stock.types";

interface BuyModal{
    activeStock:Stock|null,

    openBuyModal:(stock:Stock)=>void,
    closeBuyModal:()=>void,

}

export const useBuyModalStore=create<BuyModal>((set)=>({
    activeStock:null,
    openBuyModal:(stock)=>set({activeStock:stock}),
    closeBuyModal:()=>set({activeStock:null}),
}))