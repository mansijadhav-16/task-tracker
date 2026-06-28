import { useState, useEffect, useCallback, useMemo } from 'react';
import { toast } from 'react-toastify';
import {
  fetchTasks,
  createTask,
  updateTask,
  deleteTask,
} from '../services/api';

/**
 * useTasks — Custom hook that manages all task state and CRUD operations.
 * Keeps UI in sync with MongoDB via local React state updates (no page reload).
 */
const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ── Filter / Search / Sort state ─────────────────────────────────────────
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [sortOrder, setSortOrder] = useState('newest');

  // ── Modal state ──────────────────────────────────────────────────────────
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);

  // ── Fetch all tasks on mount ─────────────────────────────────────────────
  const loadTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message);
      toast.error(err.message || 'Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  // ── Create ───────────────────────────────────────────────────────────────
  const handleCreateTask = useCallback(async (taskData) => {
    try {
      const newTask = await createTask(taskData);
      setTasks((prev) => [newTask, ...prev]);
      setIsFormOpen(false);
      toast.success('✅ Task created successfully!');
    } catch (err) {
      toast.error(err.message || 'Failed to create task');
      throw err; // re-throw so form can handle it
    }
  }, []);

  // ── Update ───────────────────────────────────────────────────────────────
  const handleUpdateTask = useCallback(async (id, taskData) => {
    try {
      const updated = await updateTask(id, taskData);
      setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
      setEditingTask(null);
      setIsFormOpen(false);
      toast.success('✏️ Task updated successfully!');
    } catch (err) {
      toast.error(err.message || 'Failed to update task');
      throw err;
    }
  }, []);

  // ── Delete ───────────────────────────────────────────────────────────────
  const handleDeleteTask = useCallback(async (id) => {
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      setDeletingTask(null);
      toast.success('🗑️ Task deleted successfully!');
    } catch (err) {
      toast.error(err.message || 'Failed to delete task');
    }
  }, []);

  // ── Open/Close form helpers ──────────────────────────────────────────────
  const openCreateForm = useCallback(() => {
    setEditingTask(null);
    setIsFormOpen(true);
  }, []);

  const openEditForm = useCallback((task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  }, []);

  const closeForm = useCallback(() => {
    setIsFormOpen(false);
    setEditingTask(null);
  }, []);

  // ── Derived / Filtered tasks (client-side) ───────────────────────────────
  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    // Filter by status
    if (filterStatus !== 'All') {
      result = result.filter((t) => t.status === filterStatus);
    }

    // Search by title
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter((t) => t.title.toLowerCase().includes(query));
    }

    // Sort
    switch (sortOrder) {
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case 'oldest':
        result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      case 'alpha-asc':
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'alpha-desc':
        result.sort((a, b) => b.title.localeCompare(a.title));
        break;
      default:
        break;
    }

    return result;
  }, [tasks, filterStatus, searchQuery, sortOrder]);

  // ── Stats ────────────────────────────────────────────────────────────────
  const stats = useMemo(
    () => ({
      total: tasks.length,
      pending: tasks.filter((t) => t.status === 'Pending').length,
      inProgress: tasks.filter((t) => t.status === 'In Progress').length,
      completed: tasks.filter((t) => t.status === 'Completed').length,
    }),
    [tasks]
  );

  return {
    // Data
    tasks,
    filteredTasks,
    stats,
    loading,
    error,
    // Search / Filter / Sort
    searchQuery,
    setSearchQuery,
    filterStatus,
    setFilterStatus,
    sortOrder,
    setSortOrder,
    // Modal state
    isFormOpen,
    editingTask,
    deletingTask,
    setDeletingTask,
    // Handlers
    handleCreateTask,
    handleUpdateTask,
    handleDeleteTask,
    openCreateForm,
    openEditForm,
    closeForm,
    loadTasks,
  };
};

export default useTasks;
