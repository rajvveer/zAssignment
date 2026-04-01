import { useState, useMemo, useRef, useEffect } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  Download,
  FileText,
  FileJson,
  ChevronLeft,
  ChevronRight,
  Inbox,
} from 'lucide-react';
import { useAppState } from '../context/AppContext';
import { formatCurrency, formatDate, exportToCSV, exportToJSON } from '../utils/helpers';
import { expenseCategories, incomeOnlyCategories } from '../data/mockData';
import TransactionModal from './TransactionModal';

const PAGE_SIZE = 10;

export default function TransactionsTable({ embedded = false }) {
  const { state, dispatch } = useAppState();
  const isAdmin = state.role === 'admin';

  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortField, setSortField] = useState('date');
  const [sortDir, setSortDir] = useState('desc');
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editTx, setEditTx] = useState(null);
  const [exportOpen, setExportOpen] = useState(false);
  const exportRef = useRef(null);

  // Close export dropdown on outside click
  useEffect(() => {
    function handleClick(e) {
      if (exportRef.current && !exportRef.current.contains(e.target)) {
        setExportOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const filtered = useMemo(() => {
    let result = [...state.transactions];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (t) =>
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
      );
    }

    if (typeFilter !== 'all') {
      result = result.filter((t) => t.type === typeFilter);
    }

    if (categoryFilter !== 'all') {
      result = result.filter((t) => t.category === categoryFilter);
    }

    result.sort((a, b) => {
      let cmp = 0;
      if (sortField === 'date') cmp = a.date.localeCompare(b.date);
      else if (sortField === 'amount') cmp = a.amount - b.amount;
      else if (sortField === 'category') cmp = a.category.localeCompare(b.category);
      else if (sortField === 'description') cmp = a.description.localeCompare(b.description);
      return sortDir === 'asc' ? cmp : -cmp;
    });

    return result;
  }, [state.transactions, search, typeFilter, categoryFilter, sortField, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  function handleSort(field) {
    if (sortField === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('desc');
    }
  }

  function sortIcon(field) {
    if (sortField !== field) return '';
    return sortDir === 'asc' ? '↑' : '↓';
  }

  function handleSave(tx) {
    if (editTx) {
      dispatch({ type: 'UPDATE_TRANSACTION', payload: tx });
    } else {
      dispatch({ type: 'ADD_TRANSACTION', payload: tx });
    }
    setModalOpen(false);
    setEditTx(null);
  }

  function handleDelete(id) {
    if (window.confirm('Delete this transaction?')) {
      dispatch({ type: 'DELETE_TRANSACTION', payload: id });
    }
  }

  function openEdit(tx) {
    setEditTx(tx);
    setModalOpen(true);
  }

  function openAdd() {
    setEditTx(null);
    setModalOpen(true);
  }

  const allCategories = [...new Set([...expenseCategories, ...incomeOnlyCategories])];

  // Reset page when filters change
  useEffect(() => {
    setPage(1);
  }, [search, typeFilter, categoryFilter]);

  const limit = embedded ? 5 : PAGE_SIZE;
  const displayData = embedded
    ? filtered.slice(0, limit)
    : paginated;

  return (
    <>
      <div className="bg-card border border-color rounded-lg flex flex-col overflow-visible" id="transactions-section">
        <div className="p-5 md:p-6 border-b border-color flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <h2 className="text-base font-semibold text-primary m-0">
            {embedded ? 'Recent Transactions' : 'All Transactions'}
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <input
              className="py-2 px-3 pl-[32px] rounded-sm border border-color bg-input text-primary text-[0.85rem] transition-colors focus:outline-none focus:border-accent bg-no-repeat bg-[position:10px_center] w-full md:w-[220px]"
              style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'14\' height=\'14\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23a1a1aa\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Ccircle cx=\'11\' cy=\'11\' r=\'8\'/%3E%3Cpath d=\'m21 21-4.3-4.3\'/%3E%3C/svg%3E")' }}
              type="text"
              placeholder="Search transactions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              id="search-transactions"
            />
            <select
              className="py-2 px-3 rounded-sm border border-color bg-input text-primary text-[0.85rem] transition-colors focus:outline-none focus:border-accent appearance-none bg-no-repeat bg-[position:right_10px_center] pr-[30px]"
              style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'12\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%236b7280\' stroke-width=\'2\'%3E%3Cpath d=\'m6 9 6 6 6-6\'/%3E%3C/svg%3E")' }}
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              id="filter-type"
            >
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
            {!embedded && (
              <select
                className="py-2 px-3 rounded-sm border border-color bg-input text-primary text-[0.85rem] transition-colors focus:outline-none focus:border-accent appearance-none bg-no-repeat bg-[position:right_10px_center] pr-[30px]"
                style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'12\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%236b7280\' stroke-width=\'2\'%3E%3Cpath d=\'m6 9 6 6 6-6\'/%3E%3C/svg%3E")' }}
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                id="filter-category"
              >
                <option value="all">All Categories</option>
                {allCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            )}

            {/* Export dropdown */}
            <div className="relative inline-block" ref={exportRef}>
              <button
                className="inline-flex items-center gap-1.5 py-[7px] px-3.5 rounded-sm bg-hover text-secondary text-[0.8rem] font-medium border border-color transition-all hover:bg-badge hover:text-primary"
                onClick={() => setExportOpen(!exportOpen)}
                id="export-btn"
              >
                <Download size={14} />
                Export
              </button>
              {exportOpen && (
                <div className="absolute right-0 top-[calc(100%+4px)] bg-card border border-color rounded-sm shadow-lg overflow-hidden z-50 min-w-[140px]">
                  <button
                    className="w-full text-left bg-transparent border-none py-2.5 px-3.5 text-[0.85rem] text-primary flex items-center gap-2 cursor-pointer transition hover:bg-hover"
                    onClick={() => {
                      exportToCSV(filtered);
                      setExportOpen(false);
                    }}
                    id="export-csv"
                  >
                    <FileText size={14} />
                    Export CSV
                  </button>
                  <button
                    className="w-full text-left bg-transparent border-none py-2.5 px-3.5 text-[0.85rem] text-primary flex items-center gap-2 cursor-pointer transition hover:bg-hover"
                    onClick={() => {
                      exportToJSON(filtered);
                      setExportOpen(false);
                    }}
                    id="export-json"
                  >
                    <FileJson size={14} />
                    Export JSON
                  </button>
                </div>
              )}
            </div>

            {isAdmin && (
              <button className="inline-flex items-center gap-1.5 py-[7px] px-3.5 rounded-sm bg-accent text-white text-[0.8rem] font-medium transition hover:bg-accent-hover" onClick={openAdd} id="add-transaction-btn">
                <Plus size={14} />
                Add
              </button>
            )}
          </div>
        </div>

        {displayData.length === 0 ? (
          <div className="py-16 px-5 flex flex-col items-center justify-center text-center">
            <div className="w-[48px] h-[48px] rounded-full bg-badge text-tertiary flex items-center justify-center mb-4">
              <Inbox size={24} />
            </div>
            <div className="text-[1.1rem] font-semibold text-primary mb-1">No transactions found</div>
            <div className="text-[0.85rem] text-secondary max-w-[300px]">
              {search || typeFilter !== 'all' || categoryFilter !== 'all'
                ? 'Try adjusting your filters'
                : isAdmin
                ? 'Click "Add" to create your first transaction'
                : 'No transactions to display'}
            </div>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left min-w-[700px]">
                <thead>
                  <tr>
                    <th
                      onClick={() => handleSort('date')}
                      className={`text-[0.7rem] uppercase tracking-wider font-semibold py-3 px-5 border-b border-color cursor-pointer select-none whitespace-nowrap sticky top-0 transition-colors hover:bg-badge ${sortField === 'date' ? 'text-primary bg-badge' : 'text-secondary bg-badge/30'}`}
                    >
                      Date <span className="inline-block w-3 ml-1 text-tertiary">{sortIcon('date')}</span>
                    </th>
                    <th
                      onClick={() => handleSort('description')}
                      className={`text-[0.7rem] uppercase tracking-wider font-semibold py-3 px-5 border-b border-color cursor-pointer select-none whitespace-nowrap sticky top-0 transition-colors hover:bg-badge ${sortField === 'description' ? 'text-primary bg-badge' : 'text-secondary bg-badge/30'}`}
                    >
                      Description{' '}
                      <span className="inline-block w-3 ml-1 text-tertiary">{sortIcon('description')}</span>
                    </th>
                    <th
                      onClick={() => handleSort('category')}
                      className={`text-[0.7rem] uppercase tracking-wider font-semibold py-3 px-5 border-b border-color cursor-pointer select-none whitespace-nowrap sticky top-0 transition-colors hover:bg-badge ${sortField === 'category' ? 'text-primary bg-badge' : 'text-secondary bg-badge/30'}`}
                    >
                      Category{' '}
                      <span className="inline-block w-3 ml-1 text-tertiary">{sortIcon('category')}</span>
                    </th>
                    <th className="text-[0.7rem] uppercase tracking-wider font-semibold text-secondary bg-badge/30 py-3 px-5 border-b border-color select-none whitespace-nowrap sticky top-0">Type</th>
                    <th
                      onClick={() => handleSort('amount')}
                      className={`text-[0.7rem] uppercase tracking-wider font-semibold py-3 px-5 border-b border-color cursor-pointer select-none whitespace-nowrap sticky top-0 transition-colors hover:bg-badge ${sortField === 'amount' ? 'text-primary bg-badge' : 'text-secondary bg-badge/30'}`}
                      style={{ textAlign: 'right' }}
                    >
                      Amount <span className="inline-block w-3 ml-1 text-tertiary">{sortIcon('amount')}</span>
                    </th>
                    {isAdmin && <th className="text-[0.7rem] uppercase tracking-wider font-semibold text-secondary bg-badge/30 py-3 px-5 border-b border-color select-none whitespace-nowrap sticky top-0" style={{ textAlign: 'right' }}>Actions</th>}
                  </tr>
                </thead>
                <tbody>
                  {displayData.map((tx) => (
                    <tr key={tx.id} className="group hover:bg-hover transition-colors">
                      <td className="py-3.5 px-5 border-b border-light text-[0.85rem] align-middle whitespace-nowrap text-secondary text-[0.8rem]">
                        {formatDate(tx.date)}
                      </td>
                      <td className="py-3.5 px-5 border-b border-light text-[0.85rem] align-middle max-w-[200px] truncate">
                        <span className="font-medium text-primary">{tx.description}</span>
                      </td>
                      <td className="py-3.5 px-5 border-b border-light text-[0.85rem] align-middle max-w-[150px] truncate">
                        <span className="inline-flex items-center whitespace-nowrap py-1 px-2 rounded-[4px] text-[0.7rem] font-medium bg-badge text-secondary border border-color/40">{tx.category}</span>
                      </td>
                      <td className="py-3.5 px-5 border-b border-light text-[0.85rem] align-middle">
                        <span className={`inline-flex items-center whitespace-nowrap py-1 px-2.5 rounded-full text-[0.65rem] font-bold uppercase tracking-wider ${tx.type === 'income' ? 'bg-green-light text-green' : 'bg-red-light text-red'}`}>{tx.type}</span>
                      </td>
                      <td className="py-3.5 px-5 border-b border-light text-[0.85rem] align-middle" style={{ textAlign: 'right' }}>
                        <span className={`font-semibold whitespace-nowrap font-mono tracking-tight ${tx.type === 'income' ? 'text-green' : 'text-primary'}`}>
                          {tx.type === 'expense' ? '−' : '+'}
                          {formatCurrency(tx.amount)}
                        </span>
                      </td>
                      {isAdmin && (
                        <td className="py-3.5 px-5 border-b border-light text-[0.85rem] align-middle">
                          <div className="flex flex-nowrap gap-1 opacity-0 group-hover:opacity-100 transition-opacity justify-end">
                            <button
                              className="w-7 h-7 flex items-center justify-center rounded-sm bg-transparent border-none cursor-pointer text-tertiary transition-colors hover:bg-badge hover:text-primary"
                              onClick={() => openEdit(tx)}
                              title="Edit"
                            >
                              <Pencil size={14} />
                            </button>
                            <button
                              className="w-7 h-7 flex items-center justify-center rounded-sm bg-transparent border-none cursor-pointer text-tertiary transition-colors hover:bg-red-light hover:text-red"
                              onClick={() => handleDelete(tx.id)}
                              title="Delete"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {!embedded && (
              <div className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border-t border-color text-[0.8rem] text-secondary">
                <span>
                  Showing {(safePage - 1) * PAGE_SIZE + 1}–
                  {Math.min(safePage * PAGE_SIZE, filtered.length)} of{' '}
                  {filtered.length} transactions
                </span>
                <div className="flex items-center gap-1">
                  <button
                    className="min-w-[28px] h-[28px] px-2 rounded-sm border border-color bg-card text-primary text-[0.75rem] font-medium flex items-center justify-center cursor-pointer transition hover:bg-hover hover:-translate-y-px disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    disabled={safePage <= 1}
                    onClick={() => setPage(safePage - 1)}
                    id="page-prev"
                  >
                    <ChevronLeft size={14} />
                  </button>
                  {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                    let pageNum;
                    if (totalPages <= 5) {
                      pageNum = i + 1;
                    } else if (safePage <= 3) {
                      pageNum = i + 1;
                    } else if (safePage >= totalPages - 2) {
                      pageNum = totalPages - 4 + i;
                    } else {
                      pageNum = safePage - 2 + i;
                    }
                    return (
                      <button
                        key={pageNum}
                        className={`min-w-[28px] h-[28px] px-2 rounded-sm border border-color text-[0.75rem] font-medium flex items-center justify-center cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none ${safePage === pageNum ? 'bg-accent text-white border-accent hover:bg-accent hover:-translate-y-px' : 'bg-card text-primary hover:bg-hover hover:-translate-y-px'}`}
                        onClick={() => setPage(pageNum)}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                  <button
                    className="min-w-[28px] h-[28px] px-2 rounded-sm border border-color bg-card text-primary text-[0.75rem] font-medium flex items-center justify-center cursor-pointer transition hover:bg-hover hover:-translate-y-px disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    disabled={safePage >= totalPages}
                    onClick={() => setPage(safePage + 1)}
                    id="page-next"
                  >
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {modalOpen && (
        <TransactionModal
          transaction={editTx}
          onClose={() => {
            setModalOpen(false);
            setEditTx(null);
          }}
          onSave={handleSave}
        />
      )}
    </>
  );
}
