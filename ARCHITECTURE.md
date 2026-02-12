# Architecture Guide

## Repository Architecture

### Multi-Application Monorepo

This repository implements a monorepo structure where each application is completely independent, demonstrating a specific design pattern solving the same problem.

```
DesignPatternsNextJS/
├── apps/                  # Independent Next.js applications
│   ├── todo-mvc/          # Model-View-Controller
│   ├── todo-reducer/      # Reducer/Redux pattern
│   ├── todo-observable/   # Observer pattern
│   ├── todo-command/      # Command pattern
│   └── ...
├── docs/                  # Comprehensive documentation
├── ARCHITECTURE.md        # This file
├── BEST_PRACTICES.md      # Pattern-specific guidelines
└── README.md             # Main documentation
```

### Application Independence

Each application:
- Has its own package.json
- Runs on a dedicated port
- Contains no shared dependencies
- Implements the complete pattern
- Can be deployed independently

### Port Allocation Strategy

Ports are allocated by pattern category:

- **3001-3004**: Todo applications (Behavioral patterns)
- **3005-3007**: E-commerce applications (Creational patterns)
- **3008-3010**: Dashboard applications (Structural patterns)
- **3011-3014**: Additional patterns

## Pattern Implementation Architecture

### MVC (Model-View-Controller)

**Layer Separation**
```
┌─────────────────┐
│      View       │  React Components (UI)
│   (Rendering)   │  
└────────┬────────┘
         │
┌────────▼────────┐
│   Controller    │  Event handlers
│  (Coordination) │  User action routing
└────────┬────────┘
         │
┌────────▼────────┐
│     Model       │  Business logic
│  (Data/Logic)   │  State management
└─────────────────┘
```

**Data Flow**
1. User interacts with View
2. View calls Controller methods
3. Controller updates Model
4. Model notifies changes
5. View re-renders with new data

**Advantages**
- Clear separation of concerns
- Easy to test each layer independently
- Well-understood pattern
- Good for server-rendered applications

**Trade-offs**
- More boilerplate code
- Can become complex with many models
- Controllers can become fat

### Reducer Pattern (Flux/Redux)

**Unidirectional Data Flow**
```
┌─────────┐
│  Action │  Describes what happened
└────┬────┘
     │
┌────▼────┐
│ Reducer │  Pure function: (state, action) → newState
└────┬────┘
     │
┌────▼────┐
│  State  │  Single source of truth
└────┬────┘
     │
┌────▼────┐
│  View   │  React components
└────┬────┘
     │
└────┴─── User interaction triggers Action
```

**State Shape**
```typescript
interface State {
  todos: Todo[];
  filter: FilterType;
  ui: {
    loading: boolean;
    error: string | null;
  };
}
```

**Advantages**
- Predictable state updates
- Easy to debug (action log)
- Time-travel debugging possible
- Great for complex state

**Trade-offs**
- More boilerplate than hooks
- Learning curve for team
- Overkill for simple state

### Observer Pattern (Pub/Sub)

**Event-Driven Architecture**
```
┌──────────────┐
│   Subject    │  Observable state
│  (TodoStore) │  
└──────┬───────┘
       │ notify()
   ┌───┴───┬───────┬──────┐
   │       │       │      │
┌──▼──┐ ┌─▼───┐ ┌─▼───┐ ┌▼────┐
│Obs 1│ │Obs 2│ │Obs 3│ │Obs 4│  Observers
└─────┘ └─────┘ └─────┘ └─────┘  Components
```

**Subscription Management**
```typescript
class Observable<T> {
  private observers: Set<Observer<T>> = new Set();
  
  subscribe(observer: Observer<T>): Unsubscribe {
    this.observers.add(observer);
    return () => this.observers.delete(observer);
  }
  
  notify(data: T): void {
    this.observers.forEach(obs => obs.update(data));
  }
}
```

**Advantages**
- Loose coupling between components
- Easy to add new observers
- Great for real-time applications
- Scales well with many listeners

**Trade-offs**
- Can be hard to debug
- Memory leaks if not careful
- Order of notifications matters

### Command Pattern

**Command Encapsulation**
```
┌─────────────────┐
│     Client      │  Creates commands
└────────┬────────┘
         │
┌────────▼────────┐
│    Invoker      │  Executes commands
│ (CommandHistory)│  Manages undo/redo
└────────┬────────┘
         │
┌────────▼────────┐
│    Command      │  Encapsulates action
│  execute()      │  
│  undo()         │  
└────────┬────────┘
         │
┌────────▼────────┐
│    Receiver     │  Performs actual work
│   (TodoStore)   │  
└─────────────────┘
```

**Command Interface**
```typescript
interface Command {
  execute(): void;
  undo(): void;
  canExecute(): boolean;
}

class CommandHistory {
  private history: Command[] = [];
  private currentIndex = -1;
  
  execute(command: Command): void {
    if (!command.canExecute()) return;
    
    // Remove forward history
    this.history = this.history.slice(0, this.currentIndex + 1);
    
    command.execute();
    this.history.push(command);
    this.currentIndex++;
  }
  
  undo(): void {
    if (this.currentIndex >= 0) {
      this.history[this.currentIndex].undo();
      this.currentIndex--;
    }
  }
  
  redo(): void {
    if (this.currentIndex < this.history.length - 1) {
      this.currentIndex++;
      this.history[this.currentIndex].execute();
    }
  }
}
```

**Advantages**
- Undo/redo support
- Command queuing
- Macro recording
- Transaction management

**Trade-offs**
- More classes to manage
- Memory overhead for history
- Complex for simple operations

## State Management Strategies

### Local Component State
**When to use**: Component-specific UI state

```typescript
function Component() {
  const [isOpen, setIsOpen] = useState(false);
  // Use for toggles, form inputs, local UI
}
```

### Lifted State
**When to use**: Shared between few components

```typescript
function Parent() {
  const [data, setData] = useState([]);
  return (
    <>
      <ChildA data={data} />
      <ChildB setData={setData} />
    </>
  );
}
```

### Context/Provider
**When to use**: App-wide state (theme, auth)

```typescript
const ThemeContext = createContext();

function App() {
  const [theme, setTheme] = useState('light');
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <Application />
    </ThemeContext.Provider>
  );
}
```

### Reducer Pattern
**When to use**: Complex state with many actions

```typescript
const [state, dispatch] = useReducer(reducer, initialState);
// Use for complex forms, multi-step workflows
```

### External Store (Observer)
**When to use**: State shared across many components

```typescript
class Store {
  private state = {};
  subscribe(listener) { /* ... */ }
  notify() { /* ... */ }
}
```

## Component Architecture

### Presentational vs Container

**Presentational Components**
```typescript
interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
}

function TodoItem({ todo, onToggle }: Props) {
  return (
    <div onClick={() => onToggle(todo.id)}>
      {todo.text}
    </div>
  );
}
```

**Container Components**
```typescript
function TodoListContainer() {
  const [todos, setTodos] = useState([]);
  
  const handleToggle = (id: string) => {
    // Business logic
  };
  
  return <TodoList todos={todos} onToggle={handleToggle} />;
}
```

### Composition Patterns

**Component Composition**
```typescript
function Card({ children }) {
  return <div className="card">{children}</div>;
}

function App() {
  return (
    <Card>
      <Card.Header>Title</Card.Header>
      <Card.Body>Content</Card.Body>
    </Card>
  );
}
```

**Render Props**
```typescript
function DataProvider({ render }) {
  const [data, setData] = useState([]);
  return render(data);
}

<DataProvider render={data => <List items={data} />} />
```

**Higher-Order Components**
```typescript
function withAuth<P>(Component: ComponentType<P>) {
  return function AuthComponent(props: P) {
    const user = useAuth();
    if (!user) return <Login />;
    return <Component {...props} />;
  };
}
```

## Error Handling Architecture

### Error Boundaries
```typescript
class ErrorBoundary extends React.Component {
  state = { hasError: false };
  
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  
  componentDidCatch(error, errorInfo) {
    logError(error, errorInfo);
  }
  
  render() {
    if (this.state.hasError) {
      return <ErrorFallback />;
    }
    return this.props.children;
  }
}
```

### Pattern-Specific Error Handling

**MVC**
```typescript
class Controller {
  handleAction(data) {
    try {
      this.model.update(data);
    } catch (error) {
      this.view.showError(error);
    }
  }
}
```

**Reducer**
```typescript
function reducer(state, action) {
  try {
    switch (action.type) {
      // Handle actions
    }
  } catch (error) {
    return {
      ...state,
      error: error.message
    };
  }
}
```

**Command**
```typescript
class Command {
  execute() {
    if (!this.canExecute()) {
      throw new CommandExecutionError('Cannot execute');
    }
    // Execute logic
  }
}
```

## Performance Architecture

### Code Splitting
```typescript
// Route-based splitting
const TodoMVC = lazy(() => import('./apps/todo-mvc'));
const TodoReducer = lazy(() => import('./apps/todo-reducer'));

// Component-based splitting
const HeavyComponent = lazy(() => import('./HeavyComponent'));
```

### Memoization Strategy
```typescript
// Expensive computation
const filteredData = useMemo(() => {
  return data.filter(expensiveFilter);
}, [data]);

// Callback stability
const handleClick = useCallback(() => {
  doSomething(data);
}, [data]);

// Component memoization
const MemoizedComponent = memo(Component);
```

### Virtual Scrolling
For lists with 1000+ items, implement virtual scrolling:

```typescript
function VirtualList({ items, height, itemHeight }) {
  const [scrollTop, setScrollTop] = useState(0);
  
  const startIndex = Math.floor(scrollTop / itemHeight);
  const endIndex = Math.ceil((scrollTop + height) / itemHeight);
  
  const visibleItems = items.slice(startIndex, endIndex);
  
  return (
    <div onScroll={e => setScrollTop(e.target.scrollTop)}>
      {visibleItems.map(item => (
        <div key={item.id} style={{ height: itemHeight }}>
          {item.content}
        </div>
      ))}
    </div>
  );
}
```

## Testing Architecture

### Unit Testing Strategy

**Models (MVC)**
```typescript
describe('TodoModel', () => {
  it('should maintain data integrity', () => {
    const model = new TodoModel();
    model.addTodo('Test');
    expect(model.getTodos()).toHaveLength(1);
  });
});
```

**Reducers**
```typescript
describe('todoReducer', () => {
  it('should be pure', () => {
    const state1 = todoReducer(initialState, action);
    const state2 = todoReducer(initialState, action);
    expect(state1).toEqual(state2);
    expect(state1).not.toBe(state2); // New object
  });
});
```

**Commands**
```typescript
describe('AddTodoCommand', () => {
  it('should be reversible', () => {
    const command = new AddTodoCommand(store, 'test');
    const before = store.getTodos().length;
    
    command.execute();
    expect(store.getTodos().length).toBe(before + 1);
    
    command.undo();
    expect(store.getTodos().length).toBe(before);
  });
});
```

### Integration Testing

Test pattern interactions and data flow:

```typescript
describe('Pattern Integration', () => {
  it('should coordinate layers correctly', () => {
    const model = new TodoModel();
    const view = new MockView();
    const controller = new TodoController(model, view);
    
    controller.handleAdd('test');
    
    expect(model.getTodos()).toHaveLength(1);
    expect(view.lastRender).toContain('test');
  });
});
```

## Deployment Architecture

### Independent Deployment

Each application can be deployed separately:

```bash
# Deploy specific pattern
cd apps/todo-mvc
npm run build
npm run start
```

### Monorepo Deployment

Deploy all applications together:

```bash
# Build all
npm run build:all

# Deploy each to different domains
apps.todo-mvc.com
apps.todo-reducer.com
```

### Environment Configuration

```typescript
// Per-app configuration
// apps/todo-mvc/.env
NEXT_PUBLIC_API_URL=https://api.example.com
PORT=3001

// apps/todo-reducer/.env
NEXT_PUBLIC_API_URL=https://api.example.com
PORT=3002
```

## Scalability Considerations

### Horizontal Scaling

Each pattern application can scale independently based on load.

### Database Patterns

- **MVC**: Traditional ORM approach
- **Reducer**: Event sourcing
- **Observer**: Real-time database subscriptions
- **Command**: CQRS (Command Query Responsibility Segregation)

### Caching Strategies

- **MVC**: Model-level caching
- **Reducer**: Memoized selectors
- **Observer**: Subscription caching
- **Command**: Command result caching

## Migration Paths

### From One Pattern to Another

Guidelines for refactoring between patterns:

**MVC to Reducer**
1. Extract state from Model to reducer
2. Convert Controller methods to actions
3. Replace view updates with dispatch calls

**Reducer to Observer**
1. Wrap reducer in Observable store
2. Convert dispatch to store methods
3. Add subscription mechanism

**Any Pattern to Command**
1. Identify reversible operations
2. Create Command classes
3. Add CommandHistory
4. Wire up undo/redo UI
