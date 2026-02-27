import { lazy, Suspense, useEffect } from 'react';
import './App.css';
import { SuspenseBoundary } from './boundaries/SuspenseBoundary';
import { OrderConfirmationModal } from './Modals/OrderConfirmationModal';
import { SellModal } from './Modals/SellModal';
import { CardGridSkeleton } from './skeletons/CardGridSkeleton';
import { TableSkeleton } from './skeletons/TableSkeleton';
import { useHoldingStore } from './store/useHoldingStore';
import { useOrderStore } from './store/useOrderStore';
import { useStockStore } from './store/useStockStore';

const StockList = lazy(() => import('./components/StockList').then(m => ({ default: m.StockList })));
const HoldingsFeature = lazy(() => import('./features/holdings/HoldingsFeature'));
const OrdersFeature = lazy(() => import('./features/orders/OrdersFeature').then(m => ({ default: m.OrdersFeature })));

function App() {
  const allStocks = useStockStore(s => s.allStocks);
  const updateStockPrices = useStockStore(s => s.updateStockPrices);
  const { orders, executeOrder } = useOrderStore();
  const { allHoldings, updateHoldings } = useHoldingStore();

  // 1. Global Price Simulation Loop
  useEffect(() => {
    const interval = setInterval(() => {
      const priceUpdates: Record<string, number> = {};
      allStocks.forEach(stock => {
        // Random fluctuation between -1.5% and +1.5%
        const fluctuation = 1 + (Math.random() * 0.03 - 0.015);
        priceUpdates[stock.id] = Number((stock.price * fluctuation).toFixed(2));
      });
      updateStockPrices(priceUpdates);
    }, 2500); // Update every 2.5 seconds

    return () => clearInterval(interval);
  }, [allStocks, updateStockPrices]);

  // 2. Simulated Order Execution Loop
  useEffect(() => {
    const interval = setInterval(() => {
      const openOrders = orders.filter(o => o.status === 'OPEN');
      if (openOrders.length === 0) return;

      openOrders.forEach(order => {
        const stock = allStocks.find(s => s.id === order.stockId);
        if (!stock) return;

        const currentPrice = stock.price;
        let shouldExecute = false;

        if (order.executionType === 'MARKET') {
          shouldExecute = true; 
        } else if (order.executionType === 'LIMIT') {
          if (order.type === 'BUY' && currentPrice <= order.price) {
            shouldExecute = true;
          } else if (order.type === 'SELL' && currentPrice >= order.price) {
            shouldExecute = true;
          }
        }

        if (shouldExecute) {
          const execPrice = order.executionType === 'MARKET' ? currentPrice : order.price;
          executeOrder(order.id, execPrice);
          
          // Update Holdings
          const existingHolding = allHoldings.find(h => h.symbol === order.symbol);
          if (order.type === 'BUY') {
            if (existingHolding) {
              const newQty = existingHolding.qty + order.qty;
              const newInvested = existingHolding.investedValue + (execPrice * order.qty);
              const newAvg = newInvested / newQty;
              const updated = allHoldings.map(h => 
                h.symbol === order.symbol 
                  ? { 
                      ...h, 
                      qty: newQty, 
                      avgPrice: newAvg, 
                      investedValue: newInvested,
                      ltp: execPrice,
                      currentValue: newQty * execPrice,
                      pnl: (newQty * execPrice) - newInvested,
                      pnlPct: (((newQty * execPrice) / newInvested) - 1) * 100
                    } 
                  : h
              );
              updateHoldings(updated);
            } else {
              const newHolding = {
                id: `HOLD-${Date.now()}`,
                symbol: order.symbol,
                qty: order.qty,
                avgPrice: execPrice,
                ltp: execPrice,
                investedValue: execPrice * order.qty,
                currentValue: execPrice * order.qty,
                pnl: 0,
                pnlPct: 0
              };
              updateHoldings([...allHoldings, newHolding]);
            }
          } else if (order.type === 'SELL' && existingHolding) {
            const newQty = existingHolding.qty - order.qty;
            if (newQty <= 0) {
              updateHoldings(allHoldings.filter(h => h.symbol !== order.symbol));
            } else {
              const newInvested = existingHolding.investedValue * (newQty / existingHolding.qty);
              updateHoldings(allHoldings.map(h => 
                h.symbol === order.symbol 
                  ? { 
                      ...h, 
                      qty: newQty, 
                      investedValue: newInvested,
                      currentValue: newQty * execPrice,
                      pnl: (newQty * execPrice) - newInvested,
                      pnlPct: (((newQty * execPrice) / newInvested) - 1) * 100
                    } 
                  : h
              ));
            }
          }
        }
      });
    }, 1000); // Check for execution more frequently

    return () => clearInterval(interval);
  }, [orders, allStocks, executeOrder, allHoldings, updateHoldings]);

  return (
    <div className="p-4 md:p-8 space-y-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-12">
        <Suspense fallback={<TableSkeleton rows={10} cols={8} title="Holdings" />}>
          <HoldingsFeature />
        </Suspense>

        <Suspense fallback={<TableSkeleton rows={5} cols={8} title="Orders" />}>
          <OrdersFeature />
        </Suspense>

        <hr className="my-10 border-none border-t border-gray-200" />

        <div>
          <h2 className="px-6 text-2xl font-bold text-blue-900 mb-6 uppercase tracking-tight">Market Overview</h2>
          <SuspenseBoundary
            fallback={
              <>
                <CardGridSkeleton count={allStocks.length || 3} />
                <TableSkeleton rows={5} cols={6} title="Stocks" />
              </>
            }
          >
            <StockList />
          </SuspenseBoundary>
        </div>
      </div>

      <OrderConfirmationModal />
      <SellModal />
    </div>
  )
}

export default App
