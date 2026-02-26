import { lazy } from 'react'
import './App.css'
import { SuspenseBoundary } from './boundaries/SuspenseBoundary';
import { CardGridSkeleton } from './skeletons/CardGridSkeleton';
import { TableSkeleton } from './skeletons/TableSkeleton';
import { useStockStore } from './store/useStockStore';
// import { StockFilter } from './components/StockList';

const StockList = lazy(function() {
  return import('./components/StockList').then(function(module) {
    return { default: module.StockList }; 
  });
});
function App() {
    const allStocks = useStockStore(
  function(s) { return s.allStocks; }
);
  return (
    <>
        <SuspenseBoundary
        fallback={
          <>
            <CardGridSkeleton count={allStocks.length || 3} />
            <TableSkeleton rows={5} cols={6} title="Live Quotes" />
          </>
        }
        >
        <StockList/>
      </SuspenseBoundary>

    </>
  )
}

export default App
