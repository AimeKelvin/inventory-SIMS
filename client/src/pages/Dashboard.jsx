import { useEffect, useMemo, useState } from 'react';
import { api } from '../api/client.js';
import PageHeader from '../components/PageHeader.jsx';
import StatCard from '../components/StatCard.jsx';
import DataTable from '../components/DataTable.jsx';
import { money } from '../utils/format.js';

export default function Dashboard() {
  const [spareParts, setSpareParts] = useState([]);
  const [stockIn, setStockIn] = useState([]);
  const [stockOut, setStockOut] = useState([]);
  const [stockStatus, setStockStatus] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [parts, incoming, outgoing, status] = await Promise.all([
          api.getSpareParts(),
          api.getStockIn(),
          api.getStockOut(),
          api.getStockStatus(),
        ]);
        setSpareParts(parts || []);
        setStockIn(incoming || []);
        setStockOut(outgoing || []);
        setStockStatus(status || []);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const stats = useMemo(() => {
    const totalIn = stockIn.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
    const totalOut = stockOut.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
    const valueOut = stockOut.reduce((sum, item) => sum + Number(item.quantity || 0) * Number(item.unit_price || 0), 0);
    const lowStock = stockStatus.filter((item) => Number(item.remaining_quantity || 0) <= 5).length;
    return { totalIn, totalOut, valueOut, lowStock };
  }, [stockIn, stockOut, stockStatus]);

  return (
    <div>
      <PageHeader
        eyebrow="Overview"
        title="Inventory Dashboard"
        description="A clean snapshot of spare parts, movement, stock value, and low inventory alerts."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Spare parts" value={spareParts.length} hint="Registered items" />
        <StatCard label="Stock in" value={stats.totalIn} hint="Total received quantity" />
        <StatCard label="Stock out" value={stats.totalOut} hint="Total issued quantity" />
        <StatCard label="Issued value" value={money(stats.valueOut)} hint={`${stats.lowStock} low-stock item(s)`} />
      </div>

      <div className="mt-8 card p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-stone-950">Stock Status</h2>
          {loading && <span className="text-sm text-stone-500">Loading...</span>}
        </div>
        <DataTable
          rows={stockStatus.slice(0, 6)}
          emptyTitle="No stock status yet"
          emptyMessage="Add spare parts and stock records to generate stock status."
          columns={[
            { key: 'name', label: 'Spare Part' },
            { key: 'total_stock_in', label: 'Total In' },
            { key: 'total_stock_out', label: 'Total Out' },
            {
              key: 'remaining_quantity',
              label: 'Remaining',
              render: (row) => (
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${Number(row.remaining_quantity) <= 5 ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-700'}`}>
                  {row.remaining_quantity}
                </span>
              ),
            },
          ]}
        />
      </div>
    </div>
  );
}
