// src/store/store1.js (Zustand store для CRUD операций с людьми)
import { create } from 'zustand';

const usePeopleStore = create((set, get) => ({
  data: [], // Массив объектов { id, name, age, status }

  addPerson: (person) => {
    const newPerson = {
      ...person,
      id: Date.now(), // Простой генератор ID (можно заменить на uuid)
      status: false, // По умолчанию inactive
    };
    set((state) => ({ data: [...state.data, newPerson] }));
  },

  deletePerson: (id) => {
    set((state) => ({
      data: state.data.filter((p) => p.id !== id),
    }));
  },

  updatePerson: (id, updates) => {
    set((state) => ({
      data: state.data.map((p) =>
        p.id === id ? { ...p, ...updates } : p
      ),
    }));
  },

  // Дополнительно: toggleStatus (используется в компоненте)
  toggleStatus: (id) => {
    const person = get().data.find((p) => p.id === id);
    if (person) {
      get().updatePerson(id, { status: !person.status });
    }
  },
}));

export { usePeopleStore };