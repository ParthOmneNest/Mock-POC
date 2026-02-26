import { lazy, Suspense } from 'react';
import './App.css';
import { SuspenseBoundary } from './boundaries/SuspenseBoundary';
import { CardGridSkeleton } from './skeletons/CardGridSkeleton';
import { TableSkeleton } from './skeletons/TableSkeleton';
import { useStockStore } from './store/useStockStore';

const StockList = lazy(() => import('./components/StockList').then(m => ({ default: m.StockList })));
const HoldingsFeature = lazy(() => import('./features/holdings/HoldingsFeature'));

function App() {
  const allStocks = useStockStore(s => s.allStocks);

  return (
    <div className="app-container">
      <Suspense fallback={<TableSkeleton rows={10} cols={8} title="Holdings" />}>
        <HoldingsFeature />
      </Suspense>

      <hr style={{ margin: '40px 0', border: 'none', borderTop: '1px solid #E5E7EB' }} />

      <h2 style={{ padding: '0 24px', color: '#1E3A8A' }}>Market Overview</h2>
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
  )
}

export default App
