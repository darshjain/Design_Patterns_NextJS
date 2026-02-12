'use client';

import { useState, useEffect } from 'react';

/**
 * OBSERVER PATTERN
 * Event-driven architecture with pub/sub
 */

// Observable Store
class TodoStore {
  private todos: Array<{ id: number; text: string; completed: boolean }> = [];
  private listeners: Set<() => void> = new Set();
  
  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }
  
  private notify() {
    this.listeners.forEach(listener => listener());
  }
  
  addTodo(text: string) {
    this.todos.push({ id: Date.now(), text, completed: false });
    this.notify();
  }
  
  toggleTodo(id: number) {
    const todo = this.todos.find(t => t.id === id);
    if (todo) {
      todo.completed = !todo.completed;
      this.notify();
    }
  }
  
  deleteTodo(id: number) {
    this.todos = this.todos.filter(t => t.id !== id);
    this.notify();
  }
  
  getTodos() { return this.todos; }
  getActive() { return this.todos.filter(t => !t.completed); }
  getCompleted() { return this.todos.filter(t => t.completed); }
}

const store = new TodoStore();

export default function TodoObservable() {
  const [, forceUpdate] = useState(0);
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  
  useEffect(() => {
    // Subscribe to store changes
    const unsubscribe = store.subscribe(() => {
      forceUpdate(n => n + 1);
    });
    return () => unsubscribe();
  }, []);
  
  const todos = filter === 'all' ? store.getTodos()
    : filter === 'active' ? store.getActive()
    : store.getCompleted();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl p-8">
        <div className="mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Observer Pattern</h1>
          <p className="text-gray-600">Event-Driven Architecture</p>
          <div className="mt-3 p-3 bg-green-50 rounded-lg text-sm">
            <strong>Pattern:</strong> Observers subscribe to store, get notified on changes
          </div>
        </div>
        
        <div className="flex gap-2 mb-6">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && input.trim() && (store.addTodo(input), setInput(''))}
            placeholder="Add todo..."
            className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-green-500 focus:outline-none"
          />
          <button
            onClick={() => input.trim() && (store.addTodo(input), setInput(''))}
            className="px-6 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition"
          >
            Add
          </button>
        </div>
        
        <div className="flex gap-2 mb-6">
          {(['all', 'active', 'completed'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filter === f ? 'bg-green-600 text-white' : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        
        <div className="space-y-2">
          {todos.map(todo => (
            <div key={todo.id} className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => store.toggleTodo(todo.id)}
                className="w-5 h-5 rounded"
              />
              <span className={`flex-1 ${todo.completed ? 'line-through text-gray-400' : 'text-gray-900'}`}>
                {todo.text}
              </span>
              <button
                onClick={() => store.deleteTodo(todo.id)}
                className="px-3 py-1 text-red-600 hover:bg-red-50 rounded-lg transition"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
        
        <div className="mt-6 p-4 bg-gray-50 rounded-xl">
          <h3 className="font-bold mb-2">Observer Pattern Features:</h3>
          <ul className="text-sm space-y-1 text-gray-700">
            <li>- <strong>Subject:</strong> TodoStore (observable)</li>
            <li>- <strong>Observers:</strong> Components subscribe to changes</li>
            <li>- <strong>Notify:</strong> Automatic updates on state change</li>
            <li>- <strong>Decoupled:</strong> Components don't need to know each other</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
