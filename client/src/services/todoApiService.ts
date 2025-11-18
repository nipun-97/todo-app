import axios from 'axios';
import type { Todo } from '../todos';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000';
const TODOS_ENDPOINT = '/api/todos';

interface ApiTodo {
  _id: string;
  title: string;
  description?: string;
  done: boolean;
}

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const mapTodo = (todo: ApiTodo): Todo => ({
  id: todo._id,
  title: todo.title,
  description: todo.description,
  completed: todo.done,
});

export async function fetchTodos(): Promise<Todo[]> {
  const { data } = await client.get<ApiTodo[]>(TODOS_ENDPOINT);
  return data.map(mapTodo);
}

export async function createTodo(payload: { title: string; description?: string }): Promise<Todo> {
  const { data } = await client.post<ApiTodo>(TODOS_ENDPOINT, payload);
  return mapTodo(data);
}

export async function updateTodo(
  id: string,
  payload: { title?: string; description?: string }
): Promise<Todo> {
  const { data } = await client.put<ApiTodo>(`${TODOS_ENDPOINT}/${id}`, payload);
  return mapTodo(data);
}

export async function toggleTodoDone(id: string): Promise<Todo> {
  const { data } = await client.patch<ApiTodo>(`${TODOS_ENDPOINT}/${id}/done`);
  return mapTodo(data);
}

export async function deleteTodo(id: string): Promise<void> {
  await client.delete(`${TODOS_ENDPOINT}/${id}`);
}


