# Design Pattern Best Practices

## General Principles

### SOLID Principles

**Single Responsibility Principle**
Each class/function should have one reason to change. In MVC, models handle data, controllers handle logic, views handle rendering.

**Open/Closed Principle**
Open for extension, closed for modification. Use Strategy pattern to add payment methods without modifying existing code.

**Liskov Substitution Principle**
Derived classes must be substitutable for their base classes. All command implementations must properly implement execute() and undo().

**Interface Segregation Principle**
Clients shouldn't depend on interfaces they don't use. Split large interfaces into focused ones.

**Dependency Inversion Principle**
Depend on abstractions, not concretions. Controllers depend on IModel interface, not concrete Model class.

### Design Principles

**Favor Composition Over Inheritance**
Use HOCs, custom hooks, and composition patterns rather than deep inheritance hierarchies.

**Program to Interfaces**
Define clear contracts through TypeScript interfaces for commands, strategies, observers.

**Encapsulate What Varies**
Identify aspects that change and separate them from what stays the same. Strategy pattern encapsulates variable algorithms.

**Loose Coupling**
Observer pattern achieves loose coupling - subjects and observers interact through abstract interfaces.

## Pattern-Specific Guidelines

### MVC Pattern

**Model Layer**
```typescript
// Good: Pure business logic
class TodoModel {
  private todos: Todo[] = [];
  
  addTodo(text: string): void {
    if (!text.trim()) throw new Error('Invalid todo');
    this.todos.push({ id: Date.now(), text, completed: false });
  }
  
  getTodos(): Todo[] {
    return [...this.todos]; // Return copy
  }
}

// Bad: Mixed concerns
class TodoModel {
  addTodo(text: string): void {
    this.todos.push({...});
    updateUI(); // View logic in model
    saveToAPI(); // Network logic in model
  }
}
```

**Controller Layer**
```typescript
// Good: Thin controller
class TodoController {
  constructor(
    private model: TodoModel,
    private view: TodoView
  ) {}
  
  handleAdd(text: string): void {
    try {
      this.model.addTodo(text);
      this.view.render(this.model.getTodos());
    } catch (error) {
      this.view.showError(error.message);
    }
  }
}

// Bad: Fat controller
class TodoController {
  handleAdd(text: string): void {
    // Validation logic
    // Business logic
    // Presentation logic
    // All mixed together
  }
}
```

**View Layer**
```typescript
// Good: Pure presentation
function TodoView({ todos, onAdd, onToggle }: Props) {
  return (
    <div>
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} />
      ))}
    </div>
  );
}

// Bad: Business logic in view
function TodoView({ todos }: Props) {
  const [filter, setFilter] = useState('all');
  const filtered = todos.filter(t => {
    // Complex filtering logic belongs in model
    if (filter === 'active') return !t.completed;
    // ...
  });
}
```

### Reducer Pattern

**Reducer Purity**
```typescript
// Good: Pure reducer
function todoReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ADD_TODO':
      return {
        ...state,
        todos: [...state.todos, newTodo]
      };
  }
  return state;
}

// Bad: Impure reducer
function todoReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ADD_TODO':
      state.todos.push(newTodo); // Mutation!
      fetch('/api/todos', {...}); // Side effect!
      return state;
  }
}
```

**Action Creators**
```typescript
// Good: Typed action creators
const addTodo = (text: string): AddTodoAction => ({
  type: 'ADD_TODO',
  payload: { text, id: Date.now() }
});

// Bad: Inline actions with typos
dispatch({ typ: 'ADD_TODO', txt: text }); // Typo-prone
```

**State Shape**
```typescript
// Good: Normalized state
interface State {
  todos: { [id: string]: Todo };
  todoIds: string[];
  filter: FilterType;
}

// Bad: Nested duplicated state
interface State {
  activeTodos: Todo[];
  completedTodos: Todo[];
  allTodos: Todo[]; // Duplication
}
```

### Observer Pattern

**Subscription Management**
```typescript
// Good: Cleanup subscriptions
useEffect(() => {
  const unsubscribe = store.subscribe(() => {
    forceUpdate();
  });
  
  return () => unsubscribe(); // Always cleanup
}, []);

// Bad: Memory leak
useEffect(() => {
  store.subscribe(() => forceUpdate());
  // No cleanup!
}, []);
```

**Notification Strategy**
```typescript
// Good: Batch notifications
class TodoStore {
  private batchUpdate = false;
  
  beginBatch(): void {
    this.batchUpdate = true;
  }
  
  endBatch(): void {
    this.batchUpdate = false;
    this.notify();
  }
  
  private notify(): void {
    if (!this.batchUpdate) {
      this.listeners.forEach(l => l());
    }
  }
}

// Usage
store.beginBatch();
store.addTodo('1');
store.addTodo('2');
store.addTodo('3');
store.endBatch(); // Single notification
```

**Observer Interface**
```typescript
// Good: Clear interface
interface Observer<T> {
  update(data: T): void;
}

class TodoObserver implements Observer<Todo[]> {
  update(todos: Todo[]): void {
    // Handle update
  }
}

// Bad: Unclear contract
class TodoObserver {
  someMethod(data: any): void { }
  anotherMethod(): void { }
}
```

### Command Pattern

**Command Interface**
```typescript
// Good: Complete interface
interface Command {
  execute(): void;
  undo(): void;
  canExecute(): boolean;
  getDescription(): string;
}

class AddTodoCommand implements Command {
  private previousState: Todo[];
  
  execute(): void {
    this.previousState = [...this.todos];
    this.todos.push(this.newTodo);
  }
  
  undo(): void {
    this.todos = this.previousState;
  }
  
  canExecute(): boolean {
    return this.newTodo.text.length > 0;
  }
  
  getDescription(): string {
    return `Add: ${this.newTodo.text}`;
  }
}

// Bad: Incomplete implementation
class AddTodoCommand {
  execute(): void { /* ... */ }
  // Missing undo, canExecute, getDescription
}
```

**Command Composition**
```typescript
// Good: Macro commands
class MacroCommand implements Command {
  constructor(private commands: Command[]) {}
  
  execute(): void {
    this.commands.forEach(cmd => cmd.execute());
  }
  
  undo(): void {
    // Undo in reverse order
    for (let i = this.commands.length - 1; i >= 0; i--) {
      this.commands[i].undo();
    }
  }
}

// Usage
const macro = new MacroCommand([
  new AddTodoCommand('Task 1'),
  new AddTodoCommand('Task 2'),
  new AddTodoCommand('Task 3')
]);
```

### Factory Pattern

**Factory Method**
```typescript
// Good: Type-safe factory
interface Product {
  use(): void;
}

class ConcreteProductA implements Product {
  use(): void { console.log('Using A'); }
}

class ConcreteProductB implements Product {
  use(): void { console.log('Using B'); }
}

class ProductFactory {
  createProduct(type: 'A' | 'B'): Product {
    switch (type) {
      case 'A': return new ConcreteProductA();
      case 'B': return new ConcreteProductB();
      default:
        throw new Error(`Unknown type: ${type}`);
    }
  }
}

// Bad: Untyped factory
class Factory {
  create(type: any): any {
    if (type == 'A') return new A();
    return new B();
  }
}
```

**Registration Pattern**
```typescript
// Good: Extensible factory
class ProductFactory {
  private creators = new Map<string, () => Product>();
  
  register(type: string, creator: () => Product): void {
    this.creators.set(type, creator);
  }
  
  create(type: string): Product {
    const creator = this.creators.get(type);
    if (!creator) throw new Error(`Unknown type: ${type}`);
    return creator();
  }
}

// Usage
factory.register('A', () => new ProductA());
factory.register('B', () => new ProductB());
// Easy to add new types without modifying factory
```

### Strategy Pattern

**Strategy Interface**
```typescript
// Good: Clear strategy contract
interface PaymentStrategy {
  validate(): boolean;
  process(amount: number): Promise<PaymentResult>;
  getName(): string;
}

class CreditCardStrategy implements PaymentStrategy {
  validate(): boolean {
    return this.cardNumber.length === 16;
  }
  
  async process(amount: number): Promise<PaymentResult> {
    // Process payment
  }
  
  getName(): string {
    return 'Credit Card';
  }
}

// Bad: Inconsistent strategies
class CreditCardPayment {
  pay(amt: number) { /* ... */ }
}

class PayPalPayment {
  processPayment(amount: number, currency: string) { /* ... */ }
}
```

**Context Class**
```typescript
// Good: Strategy context
class PaymentProcessor {
  constructor(private strategy: PaymentStrategy) {}
  
  setStrategy(strategy: PaymentStrategy): void {
    this.strategy = strategy;
  }
  
  async processPayment(amount: number): Promise<void> {
    if (!this.strategy.validate()) {
      throw new Error('Invalid payment method');
    }
    await this.strategy.process(amount);
  }
}

// Usage
const processor = new PaymentProcessor(new CreditCardStrategy());
await processor.processPayment(100);

processor.setStrategy(new PayPalStrategy());
await processor.processPayment(200);
```

## Performance Optimization

### Memoization
```typescript
// Good: Memoize expensive computations
const FilteredTodos = memo(({ todos, filter }: Props) => {
  const filtered = useMemo(() => {
    return todos.filter(todo => {
      // Expensive filtering logic
    });
  }, [todos, filter]);
  
  return <div>{/* render filtered */}</div>;
});
```

### Batch Updates
```typescript
// Good: Batch multiple state updates
function handleBulkAdd(texts: string[]) {
  startTransition(() => {
    texts.forEach(text => dispatch({ type: 'ADD', text }));
  });
}
```

### Lazy Loading
```typescript
// Good: Lazy load heavy patterns
const CommandPattern = lazy(() => import('./patterns/CommandPattern'));

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <CommandPattern />
    </Suspense>
  );
}
```

## Testing Best Practices

### Unit Tests
```typescript
// Test pure functions
describe('todoReducer', () => {
  it('should add todo', () => {
    const state = { todos: [] };
    const action = { type: 'ADD', text: 'test' };
    const newState = todoReducer(state, action);
    expect(newState.todos).toHaveLength(1);
    expect(state.todos).toHaveLength(0); // Original unchanged
  });
});
```

### Integration Tests
```typescript
// Test pattern interactions
describe('MVC Integration', () => {
  it('should update view when model changes', () => {
    const model = new TodoModel();
    const controller = new TodoController(model, mockView);
    
    controller.handleAdd('test');
    
    expect(mockView.render).toHaveBeenCalledWith([
      expect.objectContaining({ text: 'test' })
    ]);
  });
});
```

## Common Pitfalls

### Anti-Pattern: God Object
Avoid objects that know or do too much.

### Anti-Pattern: Anemic Domain Model
Models should have behavior, not just data.

### Anti-Pattern: Premature Optimization
Choose patterns based on need, not anticipation.

### Anti-Pattern: Pattern Overuse
Not every problem needs a design pattern.

## Code Review Checklist

- [ ] Pattern correctly implements its intent
- [ ] No memory leaks (cleanup subscriptions)
- [ ] Type-safe interfaces
- [ ] Pure functions where required
- [ ] Proper error handling
- [ ] Performance considerations addressed
- [ ] Tests cover core functionality
- [ ] Documentation explains pattern choice
- [ ] No code duplication
- [ ] Follows SOLID principles
