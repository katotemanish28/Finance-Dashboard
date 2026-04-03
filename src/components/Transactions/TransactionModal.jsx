import { useState } from 'react';
import { X, Save, AlertCircle } from 'lucide-react';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../../data/mockData';
import Spinner from '../ui/Spinner';

const empty = { description: '', amount: '', date: '', type: 'expense', category: 'Food & Dining' };

function Field({ label, error, children }) {
  return (
    <div>
      <label className="block text-xs font-medium text-white/50 mb-1.5">{label}</label>
      {children}
      {error && (
        <p className="text-accent-rose text-xs mt-1 flex items-center gap-1">
          <AlertCircle size={11} />{error}
        </p>
      )}
    </div>
  );
}

export default function TransactionModal({ onClose, initial, onSave, loading = false, error = null }) {
  const isEditing = !!initial;
  const [form, setForm] = useState(
    initial ? { ...initial, amount: String(initial.amount) } : { ...empty }
  );
  const [errors, setErrors] = useState({});

  const cats = form.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const set = (k, v) => {
    setForm((f) => {
      const next = { ...f, [k]: v };
      if (k === 'type') {
        const newCats = v === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
        next.category = newCats[0];
      }
      return next;
    });
    setErrors((e) => ({ ...e, [k]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.description.trim()) errs.description = 'Description is required';
    const amt = parseFloat(form.amount);
    if (!form.amount || isNaN(amt) || amt <= 0) errs.amount = 'Enter a positive amount';
    if (!form.date) errs.date = 'Date is required';
    if (!form.category) errs.category = 'Select a category';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    const payload = { ...form, amount: parseFloat(parseFloat(form.amount).toFixed(2)) };
    // Pass up to TransactionTable which calls the API
    onSave(payload, isEditing);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-dark-700 border border-white/10 rounded-2xl shadow-modal w-full max-w-md animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
          <h3 className="text-base font-semibold text-white">
            {isEditing ? 'Edit Transaction' : 'Add Transaction'}
          </h3>
          <button
            id="modal-close"
            onClick={onClose}
            disabled={loading}
            className="p-1.5 rounded-lg hover:bg-white/5 text-white/40 hover:text-white transition-colors disabled:opacity-40"
          >
            <X size={16} />
          </button>
        </div>

        {/* API error inside modal */}
        {error && (
          <div className="mx-6 mt-4 flex items-center gap-2 p-3 rounded-xl bg-accent-rose/10 border border-accent-rose/20 text-accent-rose text-xs">
            <AlertCircle size={13} />
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <Field label="Description" error={errors.description}>
            <input
              id="field-description"
              className="input-field"
              placeholder="e.g. Monthly Salary"
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
            />
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Amount ($)" error={errors.amount}>
              <input
                id="field-amount"
                type="number"
                min="0.01"
                step="0.01"
                className="input-field"
                placeholder="0.00"
                value={form.amount}
                onChange={(e) => set('amount', e.target.value)}
              />
            </Field>
            <Field label="Date" error={errors.date}>
              <input
                id="field-date"
                type="date"
                className="input-field"
                value={form.date}
                max={new Date().toISOString().slice(0, 10)}
                onChange={(e) => set('date', e.target.value)}
              />
            </Field>
          </div>

          {/* Type toggle */}
          <Field label="Type" error={errors.type}>
            <div className="flex gap-2">
              {['income', 'expense'].map((t) => (
                <button
                  key={t}
                  type="button"
                  id={`type-${t}`}
                  onClick={() => set('type', t)}
                  className={`flex-1 py-2 rounded-xl text-sm font-semibold border transition-all capitalize ${
                    form.type === t
                      ? t === 'income'
                        ? 'bg-accent-emerald/20 text-accent-emerald border-accent-emerald/30'
                        : 'bg-accent-rose/20 text-accent-rose border-accent-rose/30'
                      : 'bg-dark-600 text-white/40 border-white/5 hover:border-white/10'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </Field>

          <Field label="Category" error={errors.category}>
            <select
              id="field-category"
              className="select-field"
              value={form.category}
              onChange={(e) => set('category', e.target.value)}
            >
              {cats.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </Field>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="btn-secondary flex-1 justify-center"
            >
              Cancel
            </button>
            <button
              type="submit"
              id="modal-save"
              disabled={loading}
              className="btn-primary flex-1 justify-center disabled:opacity-60"
            >
              {loading ? <Spinner size="sm" /> : <Save size={14} />}
              {loading ? 'Saving…' : isEditing ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
