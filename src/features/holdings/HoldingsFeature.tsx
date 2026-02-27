import React from 'react';
import { DataTable } from '../../components/DataTable';
import { useHoldingStore } from '../../store/useHoldingStore';
import type { Holding } from '../../types/stock.types';

function pnlCell(value: number, suffix: string = ''): React.ReactNode {
  const isPositive = value >= 0;
  const prefix = isPositive ? '+' : '';
  const currencySign = suffix === '%' ? '' : '$';
  return (
    <span className={`font-bold ${isPositive ? 'text-emerald-700' : 'text-rose-700'}`}>
      {prefix}{currencySign}{value.toFixed(2)}{suffix}
    </span>
  );
}

const HoldingsFeature: React.FC = () => {
  const { allHoldings } = useHoldingStore();

  return (
    <div className="p-8 bg-gray-50 rounded-2xl shadow-inner mb-12">
      <header className="mb-8 pl-2">
        <h1 className="text-blue-900 text-3xl font-black m-0 tracking-tight uppercase">Portfolio Holdings</h1>
        <p className="text-gray-500 mt-2 font-medium">Manage and track your investments performance</p>
      </header>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold text-gray-800 mb-6 px-2 border-l-4 border-blue-600">Current Holdings</h2>
        <DataTable<Holding>
          data={allHoldings}
          rowKey="id"
          filterKey="symbol"
          pageSize={10}
          enableInfiniteScroll={true}
          columns={[
            { key: 'symbol', header: 'Stocks Owned', sortable: true, 
              render: (value) => <span className="font-bold text-gray-900">{String(value)}</span> 
            },
            { key: 'qty', header: 'Qty', sortable: true },
            {
              key: 'avgPrice',
              header: 'Avg Price',
              sortable: true,
              render: (value) => '$' + Number(value).toFixed(2)
            },
            {
              key: 'ltp',
              header: 'LTP',
              sortable: true,
              render: (value) => '$' + Number(value).toFixed(2)
            },
            {
              key: 'investedValue',
              header: 'Invested',
              sortable: true,
              render: (value) => '$' + Number(value).toLocaleString()
            },
            {
              key: 'currentValue',
              header: 'Current Value',
              sortable: true,
              render: (value) => '$' + Number(value).toLocaleString()
            },
            {
              key: 'pnl',
              header: 'P&L',
              sortable: true,
              render: (value) => pnlCell(Number(value))
            },
            {
              key: 'pnlPct',
              header: 'P&L %',
              sortable: true,
              render: (value) => pnlCell(Number(value), '%')
            }
          ]}
        />
      </div>
    </div>
  );
};

export default HoldingsFeature;
