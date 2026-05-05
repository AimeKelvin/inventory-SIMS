import { useEffect, useState } from 'react';
import { api } from '../api/client.js';
import DataTable from '../components/DataTable.jsx';
import { dateOnly } from '../utils/format.js';

export default function Reports() {
  const [daily, setDaily] = useState([]);
  const [status, setStatus] = useState([]);

  async function loadReports() {
    const dailyStockOut = await api.getDailyStockOut();
    const stockStatus = await api.getStockStatus();

    setDaily(dailyStockOut || []);
    setStatus(stockStatus || []);
  }

  useEffect(() => {
    loadReports();
  }, []);

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Reports</h1>

      <section>
        <h2 className="text-lg font-semibold">Daily Stock Out</h2>

        <DataTable
          rows={daily}
          emptyTitle="No data"
          emptyMessage="No stock out today"
          columns={[
            { key: 'name', label: 'Part' },
            { key: 'quantity', label: 'Qty' },
            {
              key: 'stock_out_date',
              label: 'Date',
              render: (row) => dateOnly(row.stock_out_date),
            },
          ]}
        />
      </section>

      <section>
        <h2 className="text-lg font-semibold">Stock Status</h2>

        <DataTable
          rows={status}
          emptyTitle="No data"
          emptyMessage="No stock records"
          columns={[
            { key: 'name', label: 'Part' },
            { key: 'total_stock_in', label: 'In' },
            { key: 'total_stock_out', label: 'Out' },
            { key: 'remaining_quantity', label: 'Remaining' },
          ]}
        />
      </section>
    </div>
  );
}