import { useState } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { TODO_APP_STORAGE_KEY } from './constants/storage';
import type { FilterType } from './constants/filters';
import { TodoInput } from './components/TodoInput';
import { TodoList } from './components/TodoList';
import { TodoFilters } from './components/TodoFilters';
import { TodoStats } from './components/TodoStats';
import type { Todo } from './types/todo';

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export default function App() {
  const [todos, setTodos] = useLocalStorage<Todo[]>(TODO_APP_STORAGE_KEY, []);
  const [filter, setFilter] = useState<FilterType>('all');

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter((t) => !t.completed).length;

  const handleAdd = (text: string) => {
    const newTodo: Todo = {
      id: generateId(),
      text,
      completed: false,
      createdAt: Date.now(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  };

  const handleToggle = (id: string) => {
    setTodos((prev) => prev.map((todo) => todo.id === id ? { ...todo, completed: !todo.completed } : todo));
  };

  const handleDelete = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const handleEdit = (id: string, newText: string) => {
    setTodos((prev) => prev.map((todo) => todo.id === id ? { ...todo, text: newText } : todo));
  };

  return (
    <main className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-md mx-auto">
        <header className="mb-6 text-center">
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Todos</h1>
          <p className="text-sm text-slate-500 mt-1">Double-click to edit a todo</p>
        </header>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <TodoInput onAdd={handleAdd} />
          <TodoFilters currentFilter={filter} onChange={setFilter} />
          <TodoList 
            todos={filteredTodos}
            onToggle={handleToggle}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />
          <TodoStats activeCount={activeCount} />
        </div>
      </div>
    </main>
  );
}
