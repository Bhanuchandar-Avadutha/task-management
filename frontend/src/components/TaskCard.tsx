'use client';

import { Task } from '@/types';
import { format } from 'date-fns';
import { Pencil, Trash2, Calendar, ArrowRight } from 'lucide-react';
import clsx from 'clsx';

interface Props {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
}

const STATUS_STYLES = {
  PENDING: 'bg-yellow-500/15 text-yellow-400 border border-yellow-500/30',
  IN_PROGRESS: 'bg-blue-500/15 text-blue-400 border border-blue-500/30',
  COMPLETED: 'bg-green-500/15 text-green-400 border border-green-500/30',
};

const PRIORITY_STYLES = {
  LOW: 'bg-slate-700 text-slate-400',
  MEDIUM: 'bg-orange-500/15 text-orange-400',
  HIGH: 'bg-red-500/15 text-red-400',
};

const STATUS_LABEL = { PENDING: 'Pending', IN_PROGRESS: 'In Progress', COMPLETED: 'Completed' };
const NEXT_STATUS_LABEL = { PENDING: 'Start', IN_PROGRESS: 'Complete', COMPLETED: 'Reset' };

export default function TaskCard({ task, onEdit, onDelete, onToggle }: Props) {
  const isOverdue =
    task.dueDate && task.status !== 'COMPLETED' && new Date(task.dueDate) < new Date();

  return (
    <div className="card hover:border-slate-600 transition-all duration-200 group flex flex-col gap-3 animate-fade-in">
      {/* Top row */}
      <div className="flex items-start justify-between gap-2">
        <h3 className={clsx(
          'font-semibold text-sm leading-snug flex-1',
          task.status === 'COMPLETED' ? 'line-through text-slate-500' : 'text-slate-100'
        )}>
          {task.title}
        </h3>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
          <button
            onClick={() => onEdit(task)}
            className="p-1.5 text-slate-500 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-md transition-colors"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-md transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Description */}
      {task.description && (
        <p className="text-slate-500 text-xs leading-relaxed line-clamp-2">{task.description}</p>
      )}

      {/* Badges */}
      <div className="flex flex-wrap items-center gap-2">
        <span className={clsx('badge', STATUS_STYLES[task.status])}>{STATUS_LABEL[task.status]}</span>
        <span className={clsx('badge', PRIORITY_STYLES[task.priority])}>{task.priority}</span>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-auto pt-2 border-t border-slate-700/50">
        <div className="text-xs text-slate-500 flex items-center gap-1">
          {task.dueDate && (
            <>
              <Calendar className="w-3 h-3" />
              <span className={clsx(isOverdue && 'text-red-400')}>
                {format(new Date(task.dueDate), 'MMM d, yyyy')}
                {isOverdue && ' · Overdue'}
              </span>
            </>
          )}
        </div>
        <button
          onClick={() => onToggle(task.id)}
          className="flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
        >
          {NEXT_STATUS_LABEL[task.status]}
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
