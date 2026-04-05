import api from '@/lib/api';
import { Task, TasksResponse, TaskFilters } from '@/types';

export const taskService = {
  getAll: async (filters: TaskFilters = {}): Promise<TasksResponse> => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, val]) => {
      if (val !== undefined && val !== '') params.set(key, String(val));
    });
    const { data } = await api.get(`/tasks?${params.toString()}`);
    return data;
  },

  getOne: async (id: string): Promise<Task> => {
    const { data } = await api.get(`/tasks/${id}`);
    return data.task;
  },

  create: async (payload: Partial<Task>): Promise<Task> => {
    const { data } = await api.post('/tasks', payload);
    return data.task;
  },

  update: async (id: string, payload: Partial<Task>): Promise<Task> => {
    const { data } = await api.patch(`/tasks/${id}`, payload);
    return data.task;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/tasks/${id}`);
  },

  toggle: async (id: string): Promise<Task> => {
    const { data } = await api.patch(`/tasks/${id}/toggle`);
    return data.task;
  },
};
