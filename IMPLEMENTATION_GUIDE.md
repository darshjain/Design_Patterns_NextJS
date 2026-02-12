# Implementation Guide

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- TypeScript knowledge
- React/Next.js fundamentals
- Design patterns understanding

### Repository Setup

```bash
# Clone repository
git clone <repository-url>
cd DesignPatternsNextJS

# Install dependencies for specific app
cd apps/todo-mvc
npm install

# Run development server
npm run dev
```

## Implementing a New Pattern

### Step 1: Create Application Structure

```bash
# Create new app directory
mkdir apps/my-pattern-app

# Initialize Next.js app
cd apps/my-pattern-app
npx create-next-app@latest . --typescript --tailwind --app
```

### Step 2: Configure Package.json

```json
{
  "name": "my-pattern-app",
  "version": "1.0.0",
  "scripts": {
    "dev": "next dev -p 3015",
    "build": "next build",
    "start": "next start -p 3015"
  }
}
```

### Step 3: Implement Pattern

Create `app/page.tsx` with pattern-specific implementation:

```typescript
'use client';

/**
 * [PATTERN NAME] PATTERN
 * 
 * Purpose: [What problem does this pattern solve]
 * 
 * Use Cases:
 * - [Use case 1]
 * - [Use case 2]
 * 
 * Benefits:
 * - [Benefit 1]
 * - [Benefit 2]
 * 
 * Trade-offs:
 * - [Trade-off 1]
 * - [Trade-off 2]
 */

// Pattern implementation here
```

## Pattern Implementation Templates

### MVC Pattern Template

```typescript
'use client';

import { useState } from 'react';

// MODEL
class DataModel {
  private data: DataType[] = [];
  
  getData(): DataType[] {
    return [...this.data];
  }
  
  addData(item: DataType): void {
    this.data.push(item);
  }
  
  updateData(id: string, updates: Partial<DataType>): void {
    const index = this.data.findIndex(d => d.id === id);
    if (index !== -1) {
      this.data[index] = { ...this.data[index], ...updates };
    }
  }
  
  deleteData(id: string): void {
    this.data = this.data.filter(d => d.id !== id);
  }
}

// CONTROLLER
class DataController {
  constructor(
    private model: DataModel,
    private updateView: () => void
  ) {}
  
  handleAdd(item: DataType): void {
    this.model.addData(item);
    this.updateView();
  }
  
  handleUpdate(id: string, updates: Partial<DataType>): void {
    this.model.updateData(id, updates);
    this.updateView();
  }
  
  handleDelete(id: string): void {
    this.model.deleteData(id);
    this.updateView();
  }
}

// VIEW
export default function MVCPattern() {
  const [model] = useState(() => new DataModel());
  const [, forceUpdate] = useState(0);
  const [controller] = useState(
    () => new DataController(model, () => forceUpdate(n => n + 1))
  );
  
  return (
    <div>
      {/* UI implementation */}
    </div>
  );
}
```

### Reducer Pattern Template

```typescript
'use client';

import { useReducer, useState } from 'react';

type DataItem = {
  id: string;
  // data fields
};

type State = {
  items: DataItem[];
  // additional state
};

type Action =
  | { type: 'ADD_ITEM'; payload: DataItem }
  | { type: 'UPDATE_ITEM'; payload: { id: string; updates: Partial<DataItem> } }
  | { type: 'DELETE_ITEM'; payload: string };

function dataReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ADD_ITEM':
      return {
        ...state,
        items: [...state.items, action.payload]
      };
      
    case 'UPDATE_ITEM':
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, ...action.payload.updates }
            : item
        )
      };
      
    case 'DELETE_ITEM':
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload)
      };
      
    default:
      return state;
  }
}

export default function ReducerPattern() {
  const [state, dispatch] = useReducer(dataReducer, { items: [] });
  
  return (
    <div>
      {/* UI implementation */}
    </div>
  );
}
```

### Observer Pattern Template

```typescript
'use client';

import { useState, useEffect } from 'react';

type DataItem = {
  id: string;
  // data fields
};

class DataStore {
  private items: DataItem[] = [];
  private listeners = new Set<() => void>();
  
  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
  
  private notify(): void {
    this.listeners.forEach(listener => listener());
  }
  
  addItem(item: DataItem): void {
    this.items.push(item);
    this.notify();
  }
  
  updateItem(id: string, updates: Partial<DataItem>): void {
    const index = this.items.findIndex(i => i.id === id);
    if (index !== -1) {
      this.items[index] = { ...this.items[index], ...updates };
      this.notify();
    }
  }
  
  deleteItem(id: string): void {
    this.items = this.items.filter(i => i.id !== id);
    this.notify();
  }
  
  getItems(): DataItem[] {
    return this.items;
  }
}

const store = new DataStore();

export default function ObserverPattern() {
  const [, forceUpdate] = useState(0);
  
  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      forceUpdate(n => n + 1);
    });
    return unsubscribe;
  }, []);
  
  return (
    <div>
      {/* UI implementation */}
    </div>
  );
}
```

### Command Pattern Template

```typescript
'use client';

import { useState } from 'react';

type DataItem = {
  id: string;
  // data fields
};

interface Command {
  execute(): void;
  undo(): void;
  canExecute(): boolean;
  getDescription(): string;
}

class AddItemCommand implements Command {
  private item?: DataItem;
  
  constructor(
    private items: DataItem[],
    private data: Omit<DataItem, 'id'>,
    private notify: () => void
  ) {}
  
  execute(): void {
    this.item = { id: Date.now().toString(), ...this.data };
    this.items.push(this.item);
    this.notify();
  }
  
  undo(): void {
    if (this.item) {
      const index = this.items.findIndex(i => i.id === this.item!.id);
      this.items.splice(index, 1);
      this.notify();
    }
  }
  
  canExecute(): boolean {
    return true;
  }
  
  getDescription(): string {
    return `Add item`;
  }
}

class CommandHistory {
  private history: Command[] = [];
  private currentIndex = -1;
  
  execute(command: Command): void {
    if (!command.canExecute()) return;
    
    this.history = this.history.slice(0, this.currentIndex + 1);
    command.execute();
    this.history.push(command);
    this.currentIndex++;
  }
  
  undo(): void {
    if (this.canUndo()) {
      this.history[this.currentIndex].undo();
      this.currentIndex--;
    }
  }
  
  redo(): void {
    if (this.canRedo()) {
      this.currentIndex++;
      this.history[this.currentIndex].execute();
    }
  }
  
  canUndo(): boolean {
    return this.currentIndex >= 0;
  }
  
  canRedo(): boolean {
    return this.currentIndex < this.history.length - 1;
  }
}

export default function CommandPattern() {
  const [items, setItems] = useState<DataItem[]>([]);
  const [history] = useState(() => new CommandHistory());
  
  const notify = () => setItems([...items]);
  
  return (
    <div>
      {/* UI implementation */}
    </div>
  );
}
```

### Factory Pattern Template

```typescript
'use client';

import { useState } from 'react';

interface Product {
  id: string;
  type: string;
  render(): JSX.Element;
}

class ConcreteProductA implements Product {
  id = Date.now().toString();
  type = 'A';
  
  render(): JSX.Element {
    return <div>Product A</div>;
  }
}

class ConcreteProductB implements Product {
  id = Date.now().toString();
  type = 'B';
  
  render(): JSX.Element {
    return <div>Product B</div>;
  }
}

class ProductFactory {
  createProduct(type: 'A' | 'B'): Product {
    switch (type) {
      case 'A':
        return new ConcreteProductA();
      case 'B':
        return new ConcreteProductB();
      default:
        throw new Error(`Unknown product type: ${type}`);
    }
  }
}

export default function FactoryPattern() {
  const [factory] = useState(() => new ProductFactory());
  const [products, setProducts] = useState<Product[]>([]);
  
  const addProduct = (type: 'A' | 'B') => {
    const product = factory.createProduct(type);
    setProducts([...products, product]);
  };
  
  return (
    <div>
      {/* UI implementation */}
    </div>
  );
}
```

### Strategy Pattern Template

```typescript
'use client';

import { useState } from 'react';

interface Strategy {
  execute(data: any): any;
  getName(): string;
}

class StrategyA implements Strategy {
  execute(data: any): any {
    // Implementation A
    return data;
  }
  
  getName(): string {
    return 'Strategy A';
  }
}

class StrategyB implements Strategy {
  execute(data: any): any {
    // Implementation B
    return data;
  }
  
  getName(): string {
    return 'Strategy B';
  }
}

class Context {
  constructor(private strategy: Strategy) {}
  
  setStrategy(strategy: Strategy): void {
    this.strategy = strategy;
  }
  
  executeStrategy(data: any): any {
    return this.strategy.execute(data);
  }
}

export default function StrategyPattern() {
  const [context] = useState(() => new Context(new StrategyA()));
  
  const switchStrategy = (type: 'A' | 'B') => {
    context.setStrategy(type === 'A' ? new StrategyA() : new StrategyB());
  };
  
  return (
    <div>
      {/* UI implementation */}
    </div>
  );
}
```

## Common Implementation Patterns

### State Initialization

```typescript
// Use useState with initializer function for complex objects
const [model] = useState(() => new ComplexModel());

// Avoid creating new instances on every render
const [model] = useState(() => {
  const m = new Model();
  m.initialize();
  return m;
});
```

### Force Update Pattern

```typescript
// For patterns that need manual re-renders
const [, forceUpdate] = useState(0);

// Trigger update
forceUpdate(n => n + 1);
```

### Cleanup Pattern

```typescript
useEffect(() => {
  // Setup
  const cleanup = store.subscribe(listener);
  
  // Cleanup function
  return () => cleanup();
}, [dependencies]);
```

## Styling Guidelines

### Tailwind Classes

Use consistent Tailwind classes across patterns:

```typescript
// Container
<div className="min-h-screen bg-gradient-to-br from-[color]-50 to-[color]-100 p-8">

// Card
<div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl p-8">

// Input
<input className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-[color]-500 focus:outline-none" />

// Button
<button className="px-6 py-3 bg-[color]-600 text-white rounded-xl font-semibold hover:bg-[color]-700 transition">

// List Item
<div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
```

### Color Schemes by Pattern

- MVC: Blue (from-blue-50 to-indigo-100)
- Reducer: Purple (from-purple-50 to-pink-100)
- Observer: Green (from-green-50 to-emerald-100)
- Command: Orange (from-orange-50 to-red-100)
- Factory: Cyan (from-cyan-50 to-blue-100)
- Strategy: Violet (from-violet-50 to-purple-100)

## Testing Implementation

### Unit Test Template

```typescript
import { describe, it, expect } from '@jest/globals';
import { Model, Controller, Reducer } from './pattern';

describe('Pattern Implementation', () => {
  describe('Model/Store', () => {
    it('should manage state correctly', () => {
      const model = new Model();
      model.addItem('test');
      expect(model.getItems()).toHaveLength(1);
    });
    
    it('should maintain data integrity', () => {
      const model = new Model();
      const items = model.getItems();
      items.push({ id: '1' });
      expect(model.getItems()).toHaveLength(0); // Original unchanged
    });
  });
  
  describe('Controller/Dispatcher', () => {
    it('should coordinate actions', () => {
      const model = new Model();
      const controller = new Controller(model, () => {});
      
      controller.handleAdd('test');
      expect(model.getItems()).toHaveLength(1);
    });
  });
});
```

## Documentation Standards

### Inline Documentation

```typescript
/**
 * [ClassName]
 * 
 * Implements the [Pattern] pattern for [Purpose].
 * 
 * Responsibilities:
 * - [Responsibility 1]
 * - [Responsibility 2]
 * 
 * Usage:
 * ```typescript
 * const instance = new ClassName();
 * instance.method();
 * ```
 */
class ClassName {
  /**
   * [Method description]
   * 
   * @param param1 - Description of param1
   * @param param2 - Description of param2
   * @returns Description of return value
   * 
   * @example
   * ```typescript
   * instance.method(value1, value2);
   * ```
   */
  method(param1: Type1, param2: Type2): ReturnType {
    // Implementation
  }
}
```

### Pattern Documentation

Each pattern should include:

1. **Pattern description** at top of file
2. **Use cases** - When to use this pattern
3. **Benefits** - Advantages of the pattern
4. **Trade-offs** - Disadvantages or limitations
5. **Implementation notes** - Specific details
6. **Example usage** - How to use the pattern

## Build and Deployment

### Build Process

```bash
# Build specific app
cd apps/pattern-app
npm run build

# Test production build
npm run start
```

### Environment Variables

```bash
# Create .env.local
NEXT_PUBLIC_API_URL=https://api.example.com
NEXT_PUBLIC_PATTERN_NAME=MVC
```

### Production Checklist

- [ ] Pattern correctly implemented
- [ ] No TypeScript errors
- [ ] No console errors
- [ ] Proper cleanup (no memory leaks)
- [ ] Documentation complete
- [ ] Tests passing
- [ ] Build succeeds
- [ ] Performance acceptable
- [ ] Accessibility standards met
- [ ] Mobile responsive

## Troubleshooting

### Common Issues

**Issue**: State not updating
**Solution**: Ensure you're using forceUpdate or setState correctly

**Issue**: Memory leak warnings
**Solution**: Always return cleanup function from useEffect

**Issue**: TypeScript errors
**Solution**: Check interface implementations and type definitions

**Issue**: Build fails
**Solution**: Verify all dependencies installed, check for syntax errors

## Next Steps

After implementing a pattern:

1. Test thoroughly
2. Document usage
3. Add to main README
4. Create comparison documentation
5. Add tests
6. Deploy to production
