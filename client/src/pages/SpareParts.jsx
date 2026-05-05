import { useEffect, useState } from 'react';
import { api } from '../api/client.js';
import DataTable from '../components/DataTable.jsx';
import Toast from '../components/Toast.jsx';
import { money } from '../utils/format.js';

export default function SpareParts() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [unitPrice, setUnitPrice] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function loadItems() {
    try {
      const data = await api.getSpareParts();
      setItems(data || []);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadItems();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage('');
    setError('');

    if (!name || !category || !unitPrice) {
      setError('Please fill all fields.');
      return;
    }

    try {
      await api.createSparePart({
        name,
        category,
        unit_price: Number(unitPrice),
      });

      setName('');
      setCategory('');
      setUnitPrice('');
      setMessage('Spare part added.');
      loadItems();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="space-y-8">
      <Toast message={message} onClose={() => setMessage('')} />
      <Toast type="error" message={error} onClose={() => setError('')} />

      <h1 className="text-2xl font-bold">Spare Parts</h1>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
        <input
          className="input"
          placeholder="Spare part name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="input"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <input
          className="input"
          type="number"
          placeholder="Unit price"
          value={unitPrice}
          onChange={(e) => setUnitPrice(e.target.value)}
        />

        <button className="btn-primary">Add Spare Part</button>
      </form>

      <DataTable
        rows={items}
        emptyTitle="No spare parts"
        emptyMessage="Add a spare part first."
        columns={[
          { key: 'spare_part_id', label: 'ID' },
          { key: 'name', label: 'Name' },
          { key: 'category', label: 'Category' },
          {
            key: 'unit_price',
            label: 'Unit Price',
            render: (row) => money(row.unit_price),
          },
        ]}
      />
    </div>
  );
}