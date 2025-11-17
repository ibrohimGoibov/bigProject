// src/store/store.js (полный Zustand store для todos: список + single item + CRUD, с Axios и обновлённым base URL)
import { create } from 'zustand';
import axios from 'axios'; // Импорт Axios (npm install axios, если не установлен)

const API_BASE = 'https://to-dos-api.softclub.tj/api/to-dos'; // Обновлённый base URL

const useTodosStore = create((set, get) => ({
  data: [], // Список todos (для Swagger)
  item: null, // Single todo для детальной страницы (Infoswagger)
  error: null,
  loading: false,

  // Fetch all todos (для списка в Swagger)
  getTodo: async () => {
    set({ loading: true, error: null });
    try {
      const response = await axios.get(API_BASE);
      // Фикс: API возвращает {data: [array], errors: [], statusCode: 200} — берём inner data
      if (response.data.errors && response.data.errors.length > 0) {
        throw new Error(response.data.errors.join(', '));
      }
      set({ data: response.data.data || [], loading: false });
    } catch (err) {
      console.error('Error fetching todos:', err);
      set({ error: err.response?.data?.message || err.message || 'Failed to fetch todos', loading: false });
    }
  },

  // Fetch single todo by ID (для Infoswagger)
  getById: async (id) => {
    if (!id) {
      set({ error: 'ID обязателен' });
      return;
    }
    set({ error: null, item: null, loading: true }); // Сброс + loading
    try {
      const response = await axios.get(`https://to-dos-api.softclub.tj/api/to-dos/${id}`);
      // Фикс: Аналогично, берём inner data (объект)
      if (response.data.errors && response.data.errors.length > 0) {
        throw new Error(response.data.errors.join(', '));
      }
      const rawItem = response.data.data || response.data;
      // Если API возвращает массив, берём первый; иначе объект
      const item = Array.isArray(rawItem) ? rawItem[0] : rawItem;
      set({ item, loading: false });
    } catch (err) {
      console.error('Error fetching todo:', err);
      set({ error: err.response?.data?.message || err.message || 'Не удалось загрузить todo', loading: false });
    }
  },

  // Add new todo with images (multipart, для Swagger)
  addTodo: async (formData) => {
    set({ loading: true, error: null });
    try {
      await axios.post(API_BASE, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      // Refetch list after add
      get().getTodo();
    } catch (err) {
      console.error('Error adding todo:', err);
      set({ error: err.response?.data?.message || err.message || 'Failed to add todo', loading: false });
      throw err;
    }
  },

  // Add image to todo (для Swagger)
  addImg: async (todoId, file) => {
    if (!todoId || !file) {
      set({ error: 'Todo ID и файл обязательны' });
      return;
    }
    const formData = new FormData();
    formData.append('Image', file);
    set({ loading: true, error: null });
    try {
      await axios.post(`${API_BASE}/${todoId}/images`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      // Refetch list after add
      get().getTodo();
    } catch (err) {
      console.error('Error adding image:', err);
      set({ error: err.response?.data?.message || err.message || 'Failed to add image', loading: false });
      throw err;
    }
  },

  // Update todo (для toggle isCompleted или других полей, если нужно в Swagger)
  updateTodo: async (id, updates) => {
    if (!id || !updates) {
      set({ error: 'ID и обновления обязательны' });
      return;
    }
    set({ loading: true, error: null });
    try {
      await axios.put(`${API_BASE}/${id}`, updates, {
        headers: { 'Content-Type': 'application/json' },
      });
      // Refetch list after update
      get().getTodo();
    } catch (err) {
      console.error('Error updating todo:', err);
      set({ error: err.response?.data?.message || err.message || 'Failed to update todo', loading: false });
      throw err;
    }
  },

  // Delete todo (для Swagger)
  deleteTodo: async (id) => {
    if (!id) {
      set({ error: 'ID обязателен' });
      return;
    }
    set({ loading: true, error: null });
    try {
      await axios.delete(`${API_BASE}/${id}`);
      // Refetch list after delete
      get().getTodo();
    } catch (err) {
      console.error('Error deleting todo:', err);
      set({ error: err.response?.data?.message || err.message || 'Failed to delete todo', loading: false });
      throw err;
    }
  },

  // Delete image (для Swagger)
  deleteImg: async (imgId) => {
    if (!imgId) {
      set({ error: 'ID изображения обязателен' });
      return;
    }
    set({ loading: true, error: null });
    try {
      await axios.delete(`https://to-dos-api.softclub.tj/api/to-dos/images/${imgId}`); // Предполагаю /api/images для delete img
      get().getTodo();
    } catch (err) {
      console.error('Error deleting image:', err);
    }
  },
}));

export const useTodos = useTodosStore;