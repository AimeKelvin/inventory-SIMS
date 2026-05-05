import { useEffect, useState } from 'react';
import { api } from '../api/client.js';
import DataTable from '../components/DataTable.jsx';
import Toast from '../components/Toast.jsx';
import { dateOnly, money, today } from '../utils/format.js';

export default function StockOut() {
  const [parts, setParts] = useState([]);
  const [records, setRecords] = useState([]);

  const [sparePartId, setSparePartId] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unitPrice, setUnitPrice] = useState('');
  const [date, setDate] = useState(today());

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function loadData() {
    try {
      const spareParts = await api.getSpareParts();
      const stockOut = await api.getStockOut();

      setParts(spareParts || []);
      setRecords(stockOut || []);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  function getPartName(id) {
    const part = parts.find(p => Number(p.spare_part_id) === Number(id));
    return part ? part.name : id;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage('');
    setError('');

    if (!sparePartId || !quantity || !unitPrice || !date) {
      setError('Fill all fields');
      return;
    }

    try {
      await api.createStockOut({
        spare_part_id: Number(sparePartId),
        quantity: Number(quantity),
        unit_price: Number(unitPrice),
        stock_out_date: date,
      });

      setSparePartId('');
      setQuantity('');
      setUnitPrice('');
      setDate(today());

      setMessage('Stock out added');
      loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  async function removeRecord(id) {
    if (!confirm('Delete this record?')) return;

    try {
      await api.deleteStockOut(id);
      setMessage('Deleted');
      loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="space-y-8">
      <Toast message={message} onClose={() => setMessage('')} />
      <Toast type="error" message={error} onClose={() => setError('')} />

      <h1 className="text-2xl font-bold">Stock Out</h1>

      <form onSubmit={handleSubmit} className="max-w-md space-y-4">
        <select
          className="input"
          value={sparePartId}
          onChange={(e) => setSparePartId(e.target.value)}
        >
          <option value="">Select spare part</option>
          {parts.map(p => (
            <option key={p.spare_part_id} value={p.spare_part_id}>
              {p.name}
            </option>
          ))}
        </select>

        <input
          className="input"
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />

        <input
          className="input"
          type="number"
          placeholder="Unit price"
          value={unitPrice}
          onChange={(e) => setUnitPrice(e.target.value)}
        />

        <input
          className="input"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <button className="btn-primary">Add Stock Out</button>
      </form>

      <DataTable
        rows={records}
        emptyTitle="No records"
        emptyMessage="Add stock out first"
        columns={[
          { key: 'stock_out_id', label: 'ID' },
          {
            key: 'spare_part_id',
            label: 'Part',
            render: (row) => getPartName(row.spare_part_id),
          },
          { key: 'quantity', label: 'Qty' },
          {
            key: 'unit_price',
            label: 'Price',
            render: (row) => money(row.unit_price),
          },
          {
            key: 'total',
            label: 'Total',
            render: (row) =>
              money(Number(row.quantity) * Number(row.unit_price)),
          },
          {
            key: 'stock_out_date',
            label: 'Date',
            render: (row) => dateOnly(row.stock_out_date),
          },
          {
            key: 'actions',
            label: '',
            render: (row) => (
              <button
                onClick={() => removeRecord(row.stock_out_id)}
                className="danger-btn"
              >
                Delete
              </button>
            ),
          },
        ]}
      />
    </div>
  );
}