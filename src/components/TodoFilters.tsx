import type { FilterType } from '../constants/filters';
import { FILTER_OPTIONS } from '../constants/filters';

interface TodoFiltersProps {
  currentFilter: FilterType;
  onChange: (filter: FilterType) => void;
}

export function TodoFilters({ currentFilter, onChange }: TodoFiltersProps) {
  return (
    <div className="flex gap-2 mb-4 justify-center">
      {FILTER_OPTIONS.map((filter) => {
        const isActive = currentFilter === filter;
        return (
          <button
            key={filter}
            onClick={() => onChange(filter)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              isActive
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {filter.charAt(0).toUpperCase() + filter.slice(1)}
          </button>
        );
      })}
    </div>
  );
}
