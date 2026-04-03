import { FileX } from 'lucide-react';

export default function EmptyState({ message = 'No data available.', sub }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div className="w-14 h-14 rounded-2xl bg-dark-600 flex items-center justify-center mb-4">
        <FileX size={24} className="text-white/20" />
      </div>
      <p className="text-sm font-medium text-white/40">{message}</p>
      {sub && <p className="text-xs text-white/20 mt-1">{sub}</p>}
    </div>
  );
}
