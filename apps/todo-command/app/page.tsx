'use client';

import { useState } from 'react';

/**
 * COMMAND PATTERN
 * Encapsulates actions as objects with undo/redo
 */

type Todo = { id: number; text: string; completed: boolean };

// Command interface
interface Command {
  execute(): void;
  undo(): void;
  getDescription(): string;
}

// Add Todo Command
class AddTodoCommand implements Command {
  private addedTodo?: Todo;
  
  constructor(
    private todos: Todo[],
    private text: string,
    private notify: () => void
  ) {}
  
  execute() {
    this.addedTodo = { id: Date.now(), text: this.text, completed: false };
    this.todos.push(this.addedTodo);
    this.notify();
  }
  
  undo() {
    if (this.addedTodo) {
      const index = this.todos.findIndex(t => t.id === this.addedTodo!.id);
      this.todos.splice(index, 1);
      this.notify();
    }
  }
  
  getDescription() {
    return `Added: ${this.text}`;
  }
}

// Toggle Todo Command
class ToggleTodoCommand implements Command {
  constructor(
    private todos: Todo[],
    private id: number,
    private notify: () => void
  ) {}
  
  execute() {
    const todo = this.todos.find(t => t.id === this.id);
    if (todo) {
      todo.completed = !todo.completed;
      this.notify();
    }
  }
  
  undo() {
    this.execute(); // Toggle back
  }
  
  getDescription() {
    return `Toggled todo ${this.id}`;
  }
}

// Command History
class CommandHistory {
  private history: Command[] = [];
  private currentIndex = -1;
  
  execute(command: Command) {
    this.history = this.history.slice(0, this.currentIndex + 1);
    command.execute();
    this.history.push(command);
    this.currentIndex++;
  }
  
  undo() {
    if (this.canUndo()) {
      this.history[this.currentIndex].undo();
      this.currentIndex--;
    }
  }
  
  redo() {
    if (this.canRedo()) {
      this.currentIndex++;
      this.history[this.currentIndex].execute();
    }
  }
  
  canUndo() { return this.currentIndex >= 0; }
  canRedo() { return this.currentIndex < this.history.length - 1; }
  
  getHistory() {
    return this.history.slice(0, this.currentIndex + 1).map(c => c.getDescription());
  }
}

export default function TodoCommand() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [history] = useState(() => new CommandHistory());
  const [input, setInput] = useState('');
  const [, forceUpdate] = useState(0);
  
  const notify = () => {
    setTodos([...todos]);
    forceUpdate(n => n + 1);
  };
  
  const addTodo = () => {
    if (input.trim()) {
      history.execute(new AddTodoCommand(todos, input, notify));
      setInput('');
    }
  };
  
  const toggleTodo = (id: number) => {
    history.execute(new ToggleTodoCommand(todos, id, notify));
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-100 p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl p-8">
        <div className="mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Command Pattern</h1>
          <p className="text-gray-600">Actions as Objects with Undo/Redo</p>
          <div className="mt-3 p-3 bg-orange-50 rounded-lg text-sm">
            <strong>Pattern:</strong> Encapsulate actions, enabling undo/redo and history
          </div>
        </div>
        
        <div className="flex gap-2 mb-4">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
            placeholder="Add todo..."
            className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-orange-500 focus:outline-none"
          />
          <button
            onClick={addTodo}
            className="px-6 py-3 bg-orange-600 text-white rounded-xl font-semibold hover:bg-orange-700 transition"
          >
            Add
          </button>
        </div>
        
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => history.undo()}
            disabled={!history.canUndo()}
            className="px-4 py-2 bg-yellow-500 text-white rounded-lg font-medium disabled:opacity-30 disabled:cursor-not-allowed hover:bg-yellow-600 transition"
          >
            Undo
          </button>
          <button
            onClick={() => history.redo()}
            disabled={!history.canRedo()}
            className="px-4 py-2 bg-green-500 text-white rounded-lg font-medium disabled:opacity-30 disabled:cursor-not-allowed hover:bg-green-600 transition"
          >
            Redo
          </button>
        </div>
        
        <div className="space-y-2 mb-6">
          {todos.map(todo => (
            <div key={todo.id} className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                className="w-5 h-5 rounded"
              />
              <span className={`flex-1 ${todo.completed ? 'line-through text-gray-400' : 'text-gray-900'}`}>
                {todo.text}
              </span>
            </div>
          ))}
        </div>
        
        <div className="mt-6 p-4 bg-gray-50 rounded-xl">
          <h3 className="font-bold mb-2">Command History:</h3>
          <div className="text-sm space-y-1 text-gray-700 max-h-40 overflow-y-auto">
            {history.getHistory().map((desc, i) => (
              <div key={i}>- {desc}</div>
            ))}
          </div>
        </div>
        
        <div className="mt-4 p-4 bg-gray-50 rounded-xl">
          <h3 className="font-bold mb-2">Command Pattern Features:</h3>
          <ul className="text-sm space-y-1 text-gray-700">
            <li>- <strong>Commands:</strong> Actions as objects</li>
            <li>- <strong>Undo/Redo:</strong> Reversible operations</li>
            <li>- <strong>History:</strong> Track all commands executed</li>
            <li>- <strong>Encapsulation:</strong> Request details in command objects</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
