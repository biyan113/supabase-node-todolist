import axios from 'axios';

// Default to localhost:3000 if not specified
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export interface Todo {
  id: number;
  created_at: string;
  text: string;
  is_completed: boolean;
}

export const api = {
  getTodos: async () => {
    const response = await axios.get<Todo[]>(`${API_URL}/todos`);
    return response.data;
  },

  createTodo: async (text: string) => {
    const response = await axios.post<Todo>(`${API_URL}/todos`, { text });
    return response.data;
  },

  updateTodo: async (id: number, updates: Partial<Todo>) => {
    const response = await axios.patch<Todo>(`${API_URL}/todos/${id}`, updates);
    return response.data;
  },

  deleteTodo: async (id: number) => {
    await axios.delete(`${API_URL}/todos/${id}`);
  }
};
