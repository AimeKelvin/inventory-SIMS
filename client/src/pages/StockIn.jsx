import { useEffect, useState } from 'react';
import { api } from '../api/client.js';
import DataTable from '../components/DataTable.jsx';
import Toast from '../components/Toast.jsx';
import { dateOnly, today } from '../utils/format.js';

export default function StockIn() {
  const [parts, setParts] = useState([]);
  const [records, setRecords] = useState([]);

  const [sparePartId, setSparePartId] = useState('');
  const [quantity, setQuantity] = useState('');
  const [date, setDate] = useState(today());

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function loadData() {
    try {
      const spareParts = await api.getSpareParts();
      const stockIn = await api.getStockIn();

      setParts(spareParts || []);
      setRecords(stockIn || []);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  function getPartName(id) {
    const part = parts.find((item) => Number(item.spare_part_id) === Number(id));
    return part ? part.name : id;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage('');
    setError('');

    if (!sparePartId || !quantity || !date) {
      setError('Please fill all fields.');
      return;
    }

    try {
      await api.createStockIn({
        spare_part_id: Number(sparePartId),
        quantity: Number(quantity),
        stock_in_date: date,
      });

      setSparePartId('');
      setQuantity('');
      setDate(today());

      setMessage('Stock in added.');
      loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="space-y-8">
      <Toast message={message} onClose={() => setMessage('')} />
      <Toast type="error" message={error} onClose={() => setError('')} />

      <h1 className="text-2xl font-bold">Stock In</h1>

      <form onSubmit={handleSubmit} className="max-w-md space-y-4">
        <select
          className="input"
          value={sparePartId}
          onChange={(e) => setSparePartId(e.target.value)}
        >
          <option value="">Select spare part</option>
          {parts.map((part) => (
            <option key={part.spare_part_id} value={part.spare_part_id}>
              {part.name}
            </option>
          ))}
        </select>

        <input
          className="input"
          type="number"
          min="1"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />

        <input
          className="input"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <button className="btn-primary">Add Stock In</button>
      </form>

      <DataTable
        rows={records}
        emptyTitle="No stock in records"
        emptyMessage="Add stock in first."
        columns={[
          { key: 'stock_in_id', label: 'ID' },
          {
            key: 'spare_part_id',
            label: 'Spare Part',
            render: (row) => getPartName(row.spare_part_id),
          },
          { key: 'quantity', label: 'Quantity' },
          {
            key: 'stock_in_date',
            label: 'Date',
            render: (row) => dateOnly(row.stock_in_date),
          },
        ]}
      />
    </div>
  );
}