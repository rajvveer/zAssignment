import { useState } from 'react';
import { X } from 'lucide-react';
import { expenseCategories, incomeOnlyCategories } from '../data/mockData';

export default function TransactionModal({ transaction, onClose, onSave }) {
  const isEdit = !!transaction;
  const [form, setForm] = useState({
    description: transaction?.description || '',
    amount: transaction?.amount?.toString() || '',
    category: transaction?.category || 'Food & Dining',
    type: transaction?.type || 'expense',
    date: transaction?.date || new Date().toISOString().split('T')[0],
  });

  const categories =
    form.type === 'expense' ? expenseCategories : incomeOnlyCategories;

  function handleChange(field, value) {
    const updated = { ...form, [field]: value };
    // Reset category if type changes
    if (field === 'type') {
      const cats = value === 'expense' ? expenseCategories : incomeOnlyCategories;
      if (!cats.includes(updated.category)) {
        updated.category = cats[0];
      }
    }
    setForm(updated);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.description.trim() || !form.amount || !form.date) return;

    onSave({
      id: transaction?.id || Math.random().toString(36).substring(2, 10),
      description: form.description.trim(),
      amount: parseFloat(form.amount),
      category: form.category,
      type: form.type,
      date: form.date,
    });
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-[200] flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-card rounded-lg w-full max-w-[440px] shadow-lg border border-color" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between py-4 px-6 border-b border-color">
          <h2 className="text-base font-semibold text-primary">
            {isEdit ? 'Edit Transaction' : 'Add Transaction'}
          </h2>
          <button className="w-[28px] h-[28px] rounded-sm flex items-center justify-center text-tertiary transition hover:bg-hover hover:text-primary" onClick={onClose} id="modal-close">
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="p-6 flex flex-col gap-3.5">
            <div className="flex flex-col gap-1">
              <label className="text-[0.75rem] font-medium text-secondary" htmlFor="tx-description">
                Description
              </label>
              <input
                id="tx-description"
                className="py-2 px-3 rounded-sm border border-color bg-input text-primary text-[0.85rem] transition-colors focus:outline-none focus:border-accent"
                type="text"
                placeholder="e.g. Coffee shop"
                value={form.description}
                onChange={(e) => handleChange('description', e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-1 min-[480px]:grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-[0.75rem] font-medium text-secondary" htmlFor="tx-amount">
                  Amount ($)
                </label>
                <input
                  id="tx-amount"
                  className="py-2 px-3 rounded-sm border border-color bg-input text-primary text-[0.85rem] transition-colors focus:outline-none focus:border-accent"
                  type="number"
                  step="0.01"
                  min="0.01"
                  placeholder="0.00"
                  value={form.amount}
                  onChange={(e) => handleChange('amount', e.target.value)}
                  required
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[0.75rem] font-medium text-secondary" htmlFor="tx-date">
                  Date
                </label>
                <input
                  id="tx-date"
                  className="py-2 px-3 rounded-sm border border-color bg-input text-primary text-[0.85rem] transition-colors focus:outline-none focus:border-accent"
                  type="date"
                  value={form.date}
                  onChange={(e) => handleChange('date', e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 min-[480px]:grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-[0.75rem] font-medium text-secondary" htmlFor="tx-type">
                  Type
                </label>
                <select
                  id="tx-type"
                  className="appearance-none bg-no-repeat bg-[position:right_10px_center] pr-[30px] py-2 pl-3 rounded-sm border border-color bg-input text-primary text-[0.85rem] transition-colors focus:outline-none focus:border-accent"
                  style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'12\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%236b7280\' stroke-width=\'2\'%3E%3Cpath d=\'m6 9 6 6 6-6\'/%3E%3C/svg%3E")' }}
                  value={form.type}
                  onChange={(e) => handleChange('type', e.target.value)}
                >
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[0.75rem] font-medium text-secondary" htmlFor="tx-category">
                  Category
                </label>
                <select
                  id="tx-category"
                  className="appearance-none bg-no-repeat bg-[position:right_10px_center] pr-[30px] py-2 pl-3 rounded-sm border border-color bg-input text-primary text-[0.85rem] transition-colors focus:outline-none focus:border-accent"
                  style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'12\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%236b7280\' stroke-width=\'2\'%3E%3Cpath d=\'m6 9 6 6 6-6\'/%3E%3C/svg%3E")' }}
                  value={form.category}
                  onChange={(e) => handleChange('category', e.target.value)}
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 py-4 px-6 border-t border-color">
            <button type="button" className="inline-flex items-center gap-1.5 py-[7px] px-3.5 rounded-sm bg-hover text-secondary text-[0.8rem] font-medium border border-color transition-all hover:bg-badge hover:text-primary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="inline-flex items-center gap-1.5 py-[7px] px-3.5 rounded-sm bg-accent text-white text-[0.8rem] font-medium transition hover:bg-accent-hover" id="modal-save">
              {isEdit ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
