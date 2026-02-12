'use client';

import { useState } from 'react';

/**
 * MVC PATTERN
 * Model-View-Controller: Traditional separation of concerns
 */

// MODEL - Data and business logic
class TodoModel {
  private todos: Array<{ id: number; text: string; completed: boolean }> = [];
  
  addTodo(text: string) {
    this.todos.push({ id: Date.now(), text, completed: false });
  }
  
  toggleTodo(id: number) {
    const todo = this.todos.find(t => t.id === id);
    if (todo) todo.completed = !todo.completed;
  }
  
  deleteTodo(id: number) {
    this.todos = this.todos.filter(t => t.id !== id);
  }
  
  getTodos() { return this.todos; }
  getActive() { return this.todos.filter(t => !t.completed); }
  getCompleted() { return this.todos.filter(t => t.completed); }
}

// CONTROLLER - Handles user actions
class TodoController {
  constructor(
    private model: TodoModel,
    private updateView: () => void
  ) {}
  
  addTodo(text: string) {
    if (text.trim()) {
      this.model.addTodo(text);
      this.updateView();
    }
  }
  
  toggleTodo(id: number) {
    this.model.toggleTodo(id);
    this.updateView();
  }
  
  deleteTodo(id: number) {
    this.model.deleteTodo(id);
    this.updateView();
  }
}

// VIEW - React UI Component
export default function TodoMVC() {
  const [model] = useState(() => new TodoModel());
  const [, forceUpdate] = useState(0);
  const [controller] = useState(() => new TodoController(model, () => forceUpdate(n => n + 1)));
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  
  const todos = filter === 'all' ? model.getTodos() 
    : filter === 'active' ? model.getActive()
    : model.getCompleted();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl p-8">
        <div className="mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">MVC Pattern</h1>
          <p className="text-gray-600">Model-View-Controller Architecture</p>
          <div className="mt-3 p-3 bg-blue-50 rounded-lg text-sm">
            <strong>Pattern:</strong> Separates data (Model), UI (View), and logic (Controller)
          </div>
        </div>
        
        <div className="flex gap-2 mb-6">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && (controller.addTodo(input), setInput(''))}
            placeholder="Add todo..."
            className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:outline-none"
          />
          <button
            onClick={() => (controller.addTodo(input), setInput(''))}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition"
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
                filter === f ? 'bg-blue-600 text-white' : 'bg-gray-100 hover:bg-gray-200'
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
                onChange={() => controller.toggleTodo(todo.id)}
                className="w-5 h-5 rounded"
              />
              <span className={`flex-1 ${todo.completed ? 'line-through text-gray-400' : 'text-gray-900'}`}>
                {todo.text}
              </span>
              <button
                onClick={() => controller.deleteTodo(todo.id)}
                className="px-3 py-1 text-red-600 hover:bg-red-50 rounded-lg transition"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
        
        <div className="mt-6 p-4 bg-gray-50 rounded-xl">
          <h3 className="font-bold mb-2">MVC Components:</h3>
          <ul className="text-sm space-y-1 text-gray-700">
            <li>- <strong>Model:</strong> TodoModel class (data + methods)</li>
            <li>- <strong>View:</strong> React component (UI)</li>
            <li>- <strong>Controller:</strong> TodoController (handles actions)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
