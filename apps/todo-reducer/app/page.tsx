'use client';

import { useReducer, useState } from 'react';

/**
 * REDUCER PATTERN (Redux-style)
 * State managed through actions and pure reducer function
 */

type Todo = { id: number; text: string; completed: boolean };
type State = { todos: Todo[]; filter: 'all' | 'active' | 'completed' };
type Action =
  | { type: 'ADD'; text: string }
  | { type: 'TOGGLE'; id: number }
  | { type: 'DELETE'; id: number }
  | { type: 'SET_FILTER'; filter: 'all' | 'active' | 'completed' };

// REDUCER - Pure function that computes new state
function todoReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ADD':
      return {
        ...state,
        todos: [...state.todos, { id: Date.now(), text: action.text, completed: false }]
      };
    case 'TOGGLE':
      return {
        ...state,
        todos: state.todos.map(t => t.id === action.id ? { ...t, completed: !t.completed } : t)
      };
    case 'DELETE':
      return {
        ...state,
        todos: state.todos.filter(t => t.id !== action.id)
      };
    case 'SET_FILTER':
      return { ...state, filter: action.filter };
    default:
      return state;
  }
}

export default function TodoReducer() {
  const [state, dispatch] = useReducer(todoReducer, { todos: [], filter: 'all' });
  const [input, setInput] = useState('');
  
  const filtered = state.todos.filter(t => {
    if (state.filter === 'active') return !t.completed;
    if (state.filter === 'completed') return t.completed;
    return true;
  });
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl p-8">
        <div className="mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Reducer Pattern</h1>
          <p className="text-gray-600">Redux-style State Management</p>
          <div className="mt-3 p-3 bg-purple-50 rounded-lg text-sm">
            <strong>Pattern:</strong> Actions → Reducer → New State (immutable)
          </div>
        </div>
        
        <div className="flex gap-2 mb-6">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && input.trim() && (dispatch({ type: 'ADD', text: input }), setInput(''))}
            placeholder="Add todo..."
            className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:outline-none"
          />
          <button
            onClick={() => input.trim() && (dispatch({ type: 'ADD', text: input }), setInput(''))}
            className="px-6 py-3 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700 transition"
          >
            Add
          </button>
        </div>
        
        <div className="flex gap-2 mb-6">
          {(['all', 'active', 'completed'] as const).map(f => (
            <button
              key={f}
              onClick={() => dispatch({ type: 'SET_FILTER', filter: f })}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                state.filter === f ? 'bg-purple-600 text-white' : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        
        <div className="space-y-2">
          {filtered.map(todo => (
            <div key={todo.id} className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => dispatch({ type: 'TOGGLE', id: todo.id })}
                className="w-5 h-5 rounded"
              />
              <span className={`flex-1 ${todo.completed ? 'line-through text-gray-400' : 'text-gray-900'}`}>
                {todo.text}
              </span>
              <button
                onClick={() => dispatch({ type: 'DELETE', id: todo.id })}
                className="px-3 py-1 text-red-600 hover:bg-red-50 rounded-lg transition"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
        
        <div className="mt-6 p-4 bg-gray-50 rounded-xl">
          <h3 className="font-bold mb-2">Reducer Pattern Features:</h3>
          <ul className="text-sm space-y-1 text-gray-700">
            <li>- <strong>Actions:</strong> Describe what happened</li>
            <li>- <strong>Reducer:</strong> Pure function (state + action to new state)</li>
            <li>- <strong>Immutable:</strong> Never mutate, always return new state</li>
            <li>- <strong>Predictable:</strong> Same input = same output</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
