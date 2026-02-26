import type { Holding, Stock } from '../types/stock.types';

export const holdings: Holding[] = [
    { 
        id: 'h1', 
        symbol: 'AAPL', 
        qty: 10, 
        avgPrice: 185.50, 
        ltp: 264.58, 
        investedValue: 1855.00, 
        currentValue: 2645.80, 
        pnl: 790.80, 
        pnlPct: 42.63 
    },
    { 
        id: 'h2', 
        symbol: 'NVDA', 
        qty: 25, 
        avgPrice: 145.00, 
        ltp: 189.82, 
        investedValue: 3625.00, 
        currentValue: 4745.50, 
        pnl: 1120.50, 
        pnlPct: 30.91 
    },
    { 
        id: 'h3', 
        symbol: 'MSFT', 
        qty: 8, 
        avgPrice: 385.10, 
        ltp: 397.23, 
        investedValue: 3080.80, 
        currentValue: 3177.84, 
        pnl: 97.04, 
        pnlPct: 3.15 
    },
    { 
        id: 'h4', 
        symbol: 'JPM', 
        qty: 20, 
        avgPrice: 194.00, 
        ltp: 310.79, 
        investedValue: 3880.00, 
        currentValue: 6215.80, 
        pnl: 2335.80, 
        pnlPct: 60.20 
    },
    { 
        id: 'h5', 
        symbol: 'TSLA', 
        qty: 5, 
        avgPrice: 260.00, 
        ltp: 411.82, 
        investedValue: 1300.00, 
        currentValue: 2059.10, 
        pnl: 759.10, 
        pnlPct: 58.39 
    },
    { 
        id: 'h6', 
        symbol: 'GOOGL', 
        qty: 5, 
        avgPrice: 165.00, 
        ltp: 314.98, 
        investedValue: 825.00, 
        currentValue: 1574.90, 
        pnl: 749.90, 
        pnlPct: 90.90 
    }
];

export const stocks: Stock[] = [
    // --- Technology (Existing 1-5) ---
    { id: '1', symbol: 'AAPL', name: 'Apple Inc.', price: 264.58, change: 2.15, changePct: 1.54, volume: 42_070_000, marketCap: 3_880_000_000_000, sector: 'Technology' },
    { id: '2', symbol: 'NVDA', name: 'NVIDIA Corp.', price: 189.82, change: 1.92, changePct: 1.02, volume: 178_420_000, marketCap: 4_610_000_000_000, sector: 'Technology' },
    { id: '3', symbol: 'MSFT', name: 'Microsoft Corp.', price: 397.23, change: 4.20, changePct: -0.31, volume: 34_010_000, marketCap: 2_950_000_000_000, sector: 'Technology' },
    { id: '4', symbol: 'GOOGL', name: 'Alphabet Inc.', price: 314.98, change: -0.95, changePct: 4.01, volume: 33_660_000, marketCap: 3_810_000_000_000, sector: 'Technology' },
    { id: '5', symbol: 'META', name: 'Meta Platforms Inc.', price: 655.66, change: 10.85, changePct: 1.69, volume: 14_180_000, marketCap: 1_660_000_000_000, sector: 'Technology' },

    // --- Finance (Existing 6-10) ---
    { id: '6', symbol: 'JPM', name: 'JPMorgan Chase', price: 310.79, change: 1.05, changePct: 0.89, volume: 7_790_000, marketCap: 838_210_000_000, sector: 'Finance' },
    { id: '7', symbol: 'V', name: 'Visa Inc.', price: 320.95, change: 2.01, changePct: 0.63, volume: 6_830_000, marketCap: 611_730_000_000, sector: 'Finance' },
    { id: '8', symbol: 'MA', name: 'Mastercard Inc.', price: 524.40, change: 3.12, changePct: 0.60, volume: 2_150_000, marketCap: 478_500_000_000, sector: 'Finance' },
    { id: '9', symbol: 'BAC', name: 'Bank of America', price: 48.25, change: -0.15, changePct: -0.31, volume: 32_400_000, marketCap: 375_200_000_000, sector: 'Finance' },
    { id: '10', symbol: 'GS', name: 'Goldman Sachs', price: 412.10, change: 5.45, changePct: 1.34, volume: 1_850_000, marketCap: 135_600_000_000, sector: 'Finance' },

    // --- Automotive (Existing 11-15) ---
    { id: '11', symbol: 'TSLA', name: 'Tesla Inc.', price: 411.82, change: -7.30, changePct: 0.03, volume: 57_910_000, marketCap: 1_550_000_000_000, sector: 'Automotive' },
    { id: '12', symbol: 'F', name: 'Ford Motor Co.', price: 12.15, change: 0.08, changePct: 0.66, volume: 45_200_000, marketCap: 48_500_000_000, sector: 'Automotive' },
    { id: '13', symbol: 'GM', name: 'General Motors', price: 45.30, change: -0.42, changePct: -0.92, volume: 12_800_000, marketCap: 51_200_000_000, sector: 'Automotive' },
    { id: '14', symbol: 'TM', name: 'Toyota Motor Corp.', price: 215.60, change: 1.25, changePct: 0.58, volume: 1_200_000, marketCap: 285_400_000_000, sector: 'Automotive' },
    { id: '15', symbol: 'STLA', name: 'Stellantis N.V.', price: 24.18, change: -0.12, changePct: -0.49, volume: 4_300_000, marketCap: 74_200_000_000, sector: 'Automotive' },

    // --- Healthcare (16-25) ---
    { id: '16', symbol: 'LLY', name: 'Eli Lilly & Co.', price: 920.45, change: 12.30, changePct: 1.35, volume: 2_800_000, marketCap: 870_000_000_000, sector: 'Healthcare' },
    { id: '17', symbol: 'UNH', name: 'UnitedHealth Group', price: 585.10, change: -2.40, changePct: -0.41, volume: 3_100_000, marketCap: 540_000_000_000, sector: 'Healthcare' },
    { id: '18', symbol: 'JNJ', name: 'Johnson & Johnson', price: 162.30, change: 0.85, changePct: 0.52, volume: 6_400_000, marketCap: 390_000_000_000, sector: 'Healthcare' },
    { id: '19', symbol: 'MRK', name: 'Merck & Co.', price: 128.50, change: 1.10, changePct: 0.86, volume: 5_900_000, marketCap: 325_000_000_000, sector: 'Healthcare' },
    { id: '20', symbol: 'ABBV', name: 'AbbVie Inc.', price: 178.90, change: -0.45, changePct: -0.25, volume: 4_200_000, marketCap: 315_000_000_000, sector: 'Healthcare' },
    { id: '21', symbol: 'PFE', name: 'Pfizer Inc.', price: 28.40, change: -0.15, changePct: -0.52, volume: 22_000_000, marketCap: 160_000_000_000, sector: 'Healthcare' },
    { id: '22', symbol: 'AMGN', name: 'Amgen Inc.', price: 315.60, change: 4.20, changePct: 1.35, volume: 1_900_000, marketCap: 168_000_000_000, sector: 'Healthcare' },
    { id: '23', symbol: 'ISRG', name: 'Intuitive Surgical', price: 495.20, change: 8.70, changePct: 1.79, volume: 1_400_000, marketCap: 175_000_000_000, sector: 'Healthcare' },
    { id: '24', symbol: 'TMO', name: 'Thermo Fisher Scientific', price: 560.80, change: -3.10, changePct: -0.55, volume: 1_100_000, marketCap: 215_000_000_000, sector: 'Healthcare' },
    { id: '25', symbol: 'CVS', name: 'CVS Health', price: 74.30, change: 0.65, changePct: 0.88, volume: 7_800_000, marketCap: 94_000_000_000, sector: 'Healthcare' },

    // --- E-commerce & Retail (26-35) ---
    { id: '26', symbol: 'AMZN', name: 'Amazon.com Inc.', price: 215.40, change: 3.20, changePct: 1.51, volume: 38_000_000, marketCap: 2_250_000_000_000, sector: 'Consumer' },
    { id: '27', symbol: 'WMT', name: 'Walmart Inc.', price: 82.15, change: 0.45, changePct: 0.55, volume: 15_000_000, marketCap: 660_000_000_000, sector: 'Consumer' },
    { id: '28', symbol: 'HD', name: 'Home Depot Inc.', price: 365.40, change: -1.20, changePct: -0.33, volume: 3_800_000, marketCap: 362_000_000_000, sector: 'Consumer' },
    { id: '29', symbol: 'COST', name: 'Costco Wholesale', price: 885.30, change: 11.20, changePct: 1.28, volume: 1_800_000, marketCap: 392_000_000_000, sector: 'Consumer' },
    { id: '30', symbol: 'PG', name: 'Procter & Gamble', price: 168.20, change: 0.90, changePct: 0.54, volume: 5_200_000, marketCap: 398_000_000_000, sector: 'Consumer' },
    { id: '31', symbol: 'NKE', name: 'Nike Inc.', price: 94.50, change: -2.10, changePct: -2.17, volume: 8_500_000, marketCap: 142_000_000_000, sector: 'Consumer' },
    { id: '32', symbol: 'KO', name: 'Coca-Cola Co.', price: 68.40, change: 0.30, changePct: 0.44, volume: 11_000_000, marketCap: 295_000_000_000, sector: 'Consumer' },
    { id: '33', symbol: 'PEP', name: 'PepsiCo Inc.', price: 172.15, change: -0.85, changePct: -0.49, volume: 4_100_000, marketCap: 236_000_000_000, sector: 'Consumer' },
    { id: '34', symbol: 'MCD', name: "McDonald's Corp.", price: 295.60, change: 1.45, changePct: 0.49, volume: 2_600_000, marketCap: 212_000_000_000, sector: 'Consumer' },
    { id: '35', symbol: 'SBUX', name: 'Starbucks Corp.', price: 98.40, change: 0.75, changePct: 0.77, volume: 6_200_000, marketCap: 110_000_000_000, sector: 'Consumer' },

    // --- Energy & Industrials (36-45) ---
    { id: '36', symbol: 'XOM', name: 'Exxon Mobil Corp.', price: 118.50, change: -0.65, changePct: -0.55, volume: 14_000_000, marketCap: 525_000_000_000, sector: 'Energy' },
    { id: '37', symbol: 'CVX', name: 'Chevron Corp.', price: 154.20, change: -0.90, changePct: -0.58, volume: 7_200_000, marketCap: 285_000_000_000, sector: 'Energy' },
    { id: '38', symbol: 'CAT', name: 'Caterpillar Inc.', price: 345.10, change: 5.30, changePct: 1.56, volume: 2_100_000, marketCap: 170_000_000_000, sector: 'Industrials' },
    { id: '39', symbol: 'GE', name: 'GE Aerospace', price: 185.40, change: 2.15, changePct: 1.17, volume: 4_500_000, marketCap: 202_000_000_000, sector: 'Industrials' },
    { id: '40', symbol: 'BA', name: 'Boeing Co.', price: 158.20, change: -4.50, changePct: -2.77, volume: 9_100_000, marketCap: 96_000_000_000, sector: 'Industrials' },
    { id: '41', symbol: 'HON', name: 'Honeywell Intl.', price: 212.50, change: 1.10, changePct: 0.52, volume: 2_400_000, marketCap: 138_000_000_000, sector: 'Industrials' },
    { id: '42', symbol: 'UPS', name: 'United Parcel Service', price: 138.40, change: -1.25, changePct: -0.90, volume: 3_900_000, marketCap: 118_000_000_000, sector: 'Industrials' },
    { id: '43', symbol: 'DE', name: 'Deere & Co.', price: 395.60, change: 6.80, changePct: 1.75, volume: 1_200_000, marketCap: 112_000_000_000, sector: 'Industrials' },
    { id: '44', symbol: 'LMT', name: 'Lockheed Martin', price: 545.20, change: 3.40, changePct: 0.63, volume: 1_100_000, marketCap: 130_000_000_000, sector: 'Industrials' },
    { id: '45', symbol: 'RTX', name: 'RTX Corporation', price: 122.30, change: 0.85, changePct: 0.70, volume: 4_800_000, marketCap: 162_000_000_000, sector: 'Industrials' },

    // --- Technology/Communication Expansion (46-50) ---
    { id: '46', symbol: 'NFLX', name: 'Netflix Inc.', price: 685.40, change: 9.20, changePct: 1.36, volume: 2_900_000, marketCap: 295_000_000_000, sector: 'Technology' },
    { id: '47', symbol: 'ADBE', name: 'Adobe Inc.', price: 512.30, change: -4.10, changePct: -0.79, volume: 2_400_000, marketCap: 228_000_000_000, sector: 'Technology' },
    { id: '48', symbol: 'CRM', name: 'Salesforce Inc.', price: 298.50, change: 3.20, changePct: 1.08, volume: 4_100_000, marketCap: 288_000_000_000, sector: 'Technology' },
    { id: '49', symbol: 'AMD', name: 'Advanced Micro Devices', price: 156.40, change: 2.10, changePct: 1.36, volume: 45_000_000, marketCap: 252_000_000_000, sector: 'Technology' },
    { id: '50', symbol: 'INTC', name: 'Intel Corp.', price: 22.15, change: -0.45, changePct: -1.99, volume: 35_000_000, marketCap: 94_000_000_000, sector: 'Technology' }
];
