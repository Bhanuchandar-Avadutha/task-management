'use client';

import { useState, useEffect, useCallback } from 'react';
import { TaskFilters, TaskStatus, Priority } from '@/types';
import { Search, X } from 'lucide-react';

interface Props {
  filters: TaskFilters;
  onChange: (filters: TaskFilters) => void;
}

export default function FilterBar({ filters, onChange }: Props) {
  const [search, setSearch] = useState(filters.search || '');

  // Debounce search
  useEffect(() => {
    const t = setTimeout(() => {
      onChange({ ...filters, search, page: 1 });
    }, 400);
    return () => clearTimeout(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const clearAll = () => {
    setSearch('');
    onChange({ page: 1, limit: filters.limit });
  };

  const hasFilters = search || filters.status || filters.priority;

  return (
    <div className="flex flex-col sm:flex-row gap-3 bg-slate-900 p-3 rounded-xl border border-slate-800">
      {/* Search */}
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search tasks..."
          className="input-field pl-9"
        />
        {search && (
          <button
            onClick={() => setSearch('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Status */}
      <select
        value={filters.status || ''}
        onChange={(e) => onChange({ ...filters, status: e.target.value as TaskStatus | '', page: 1 })}
        className="input-field sm:w-40 bg-slate-800"
      >
        <option value="">All Status</option>
        <option value="PENDING">Pending</option>
        <option value="IN_PROGRESS">In Progress</option>
        <option value="COMPLETED">Completed</option>
      </select>

      {/* Priority */}
      <select
        value={filters.priority || ''}
        onChange={(e) => onChange({ ...filters, priority: e.target.value as Priority | '', page: 1 })}
        className="input-field sm:w-36 bg-slate-800"
      >
        <option value="">All Priority</option>
        <option value="LOW">Low</option>
        <option value="MEDIUM">Medium</option>
        <option value="HIGH">High</option>
      </select>

      {/* Sort */}
      <select
        value={`${filters.sortBy || 'createdAt'}_${filters.sortOrder || 'desc'}`}
        onChange={(e) => {
          const [sortBy, sortOrder] = e.target.value.split('_');
          onChange({ ...filters, sortBy, sortOrder: sortOrder as 'asc' | 'desc', page: 1 });
        }}
        className="input-field sm:w-44 bg-slate-800"
      >
        <option value="createdAt_desc">Newest First</option>
        <option value="createdAt_asc">Oldest First</option>
        <option value="dueDate_asc">Due Date ↑</option>
        <option value="dueDate_desc">Due Date ↓</option>
        <option value="title_asc">Title A-Z</option>
      </select>

      {hasFilters && (
        <button onClick={clearAll} className="btn-secondary text-sm shrink-0 flex items-center gap-1.5">
          <X className="w-3.5 h-3.5" /> Clear
        </button>
      )}
    </div>
  );
}
