import React from 'react';
import { DataTable } from '../../components/DataTable';
import { useHoldingStore } from '../../store/useHoldingStore';
import type { Holding } from '../../types/stock.types';



function pnlCell(value: number, suffix: string = ''): React.ReactNode {
  const isPositive = value >= 0;
  const textColour = isPositive ? '#166534' : '#991B1B';
  const prefix = isPositive ? '+' : '';
  const currencySign = suffix === '%' ? '' : '$';
  return (
    <span style={{ color: textColour, fontWeight: 'bold' }}>
      {prefix}{currencySign}{value.toFixed(2)}{suffix}
    </span>
  );
}

const HoldingsFeature: React.FC = () => {
  const { allHoldings } = useHoldingStore();



  return (
    <div style={{ padding: '24px', backgroundColor: '#F9FAFB', minHeight: '100vh' }}>
      <header style={{ marginBottom: '32px' }}>
        <h1 style={{ color: '#1E3A8A', fontSize: '28px', fontWeight: 'bold', margin: 0 }}>Portfolio Holdings</h1>
        <p style={{ color: '#6B7280', marginTop: '8px' }}>Manage and track your investments performance</p>
      </header>

      <div style={{ backgroundColor: '#fff', padding: '16px', borderRadius: '12px', boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1)' }}>
        <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#374151', marginBottom: '16px' }}>Current Holdings</h2>
        <DataTable<Holding>
          data={allHoldings}
          rowKey="id"
          filterKey="symbol"
          pageSize={10}
          enableInfiniteScroll={true}
          columns={[
            { key: 'symbol', header: 'Stocks Owned', sortable: true, 
              render: (value) => <span style={{ fontWeight: '600' }}>{String(value)}</span> 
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
