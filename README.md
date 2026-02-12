# Design Patterns in Next.js - Comprehensive Guide

A professional reference implementation demonstrating 14+ design patterns in production Next.js applications. Each pattern is implemented as a complete, working application solving identical problems with different architectural approaches.

## Overview

This repository demonstrates how different design patterns solve the same problems, allowing direct comparison of approaches, trade-offs, and use cases.

## Pattern Catalog

### Behavioral Patterns

**Purpose**: Define communication patterns between objects

- **MVC (Model-View-Controller)** - Traditional separation of concerns
- **Reducer (Flux/Redux)** - Predictable state with pure functions
- **Observer (Pub/Sub)** - Event-driven, decoupled communication
- **Command** - Encapsulated actions with undo/redo support
- **Mediator** - Centralized communication hub
- **Strategy** - Interchangeable algorithms at runtime

### Creational Patterns

**Purpose**: Object creation mechanisms

- **Factory** - Dynamic object instantiation
- **Builder** - Step-by-step complex object construction
- **Singleton** - Single instance with global access

### Structural Patterns

**Purpose**: Object composition and relationships

- **Composite** - Tree structures of objects
- **Adapter** - Interface compatibility layer
- **Decorator** - Dynamic behavior addition
- **Facade** - Simplified complex system interface

### Architectural Patterns

**Purpose**: High-level application organization

- **Custom Hooks** - Reusable logic composition
- **Provider/Context** - Global state without prop drilling
- **Higher-Order Components** - Component enhancement
- **Composition** - Component building blocks

## Implementation Matrix

### Todo Application (4 Implementations)

| Pattern | Port | State Management | Key Feature |
|---------|------|------------------|-------------|
| MVC | 3001 | TodoModel class | Explicit layer separation |
| Reducer | 3002 | useReducer hook | Immutable updates |
| Observer | 3003 | TodoStore + listeners | Event-driven updates |
| Command | 3004 | CommandHistory | Reversible operations |

### E-commerce Application (3 Implementations)

| Pattern | Port | Focus | Key Feature |
|---------|------|-------|-------------|
| Factory | 3005 | Product creation | Dynamic instantiation |
| Strategy | 3006 | Payment methods | Interchangeable algorithms |
| Observer | 3007 | Real-time cart | Event propagation |

### Dashboard Application (3 Implementations)

| Pattern | Port | Focus | Key Feature |
|---------|------|-------|-------------|
| Provider | 3008 | Auth & theme | Context-based sharing |
| HOC | 3009 | Access control | Component wrapping |
| Composition | 3010 | UI building | Composable components |

### Chat Application (2 Implementations)

| Pattern | Port | Focus | Key Feature |
|---------|------|-------|-------------|
| Mediator | 3011 | Message routing | Centralized communication |
| Observer | 3012 | Real-time updates | Event broadcasting |

## Quick Start

### Using Makefile (Recommended)

```bash
# See all available commands
make help

# Run specific app
make dev-todo-mvc              # http://localhost:3001
make dev-todo-reducer          # http://localhost:3002
make dev-ecommerce-factory     # http://localhost:3005

# Install dependencies for all apps
make install-all

# Build all apps
make build-all

# Verify all builds pass
make verify

# Get repository status
make status
```

### Using npm directly

```bash
# Install and run specific app
cd apps/todo-mvc
npm install
npm run dev
```

Visit http://localhost:3001 (or respective port)

## Pattern Comparison

### State Management Approaches

**MVC Pattern**
```typescript
class TodoModel {
  private todos: Todo[];
  addTodo(text: string) { this.todos.push(...) }
}
class TodoController {
  constructor(private model: TodoModel) {}
  handleAdd(text: string) { this.model.addTodo(text) }
}
```

**Reducer Pattern**
```typescript
type Action = { type: 'ADD_TODO'; text: string };
function todoReducer(state: State, action: Action): State {
  switch(action.type) {
    case 'ADD_TODO': return { ...state, todos: [...state.todos, newTodo] };
  }
}
```

**Observer Pattern**
```typescript
class TodoStore {
  private listeners = new Set<() => void>();
  subscribe(listener: () => void) { this.listeners.add(listener); }
  notify() { this.listeners.forEach(l => l()); }
}
```

**Command Pattern**
```typescript
class AddTodoCommand implements Command {
  execute() { /* add todo */ }
  undo() { /* remove todo */ }
}
class CommandHistory {
  execute(cmd: Command) { cmd.execute(); this.history.push(cmd); }
  undo() { this.history.pop()?.undo(); }
}
```

## When To Use Each Pattern

### MVC
- Traditional web applications
- Team familiar with MVC architecture
- Need explicit separation of concerns
- Server-rendered applications

### Reducer
- Complex state management
- Need predictable state updates
- Time-travel debugging required
- Large-scale applications

### Observer
- Real-time applications
- Event-driven architecture
- Decoupled component communication
- Reactive systems

### Command
- Undo/redo functionality required
- Transaction management
- Macro recording/playback
- Operation queuing

### Factory
- Dynamic object creation
- Plugin systems
- Multiple product variants
- Runtime type determination

### Strategy
- Multiple algorithms for same task
- Payment processing
- Sorting/filtering variations
- Runtime behavior switching

### Provider/Context
- Shared application state
- Theme management
- Authentication state
- Localization

### HOC
- Cross-cutting concerns
- Authentication checks
- Logging/analytics
- Component enhancement

## Best Practices

### General Principles

**1. Single Responsibility**
Each pattern implementation focuses on one concern. Models manage data, controllers handle logic, views render UI.

**2. Open/Closed Principle**
Patterns are open for extension but closed for modification. New strategies, commands, or observers can be added without changing existing code.

**3. Dependency Inversion**
Depend on abstractions, not concrete implementations. Use interfaces for commands, strategies, and observers.

**4. Immutability**
Particularly in Reducer pattern - never mutate state directly, always return new objects.

**5. Type Safety**
Leverage TypeScript for compile-time safety. Define clear interfaces for all pattern components.

### Pattern-Specific Practices

**MVC**
- Keep models independent of views
- Controllers should be thin, delegating to models
- Views should only render, not contain business logic
- Use dependency injection for testability

**Reducer**
- Reducers must be pure functions
- Never mutate state in reducers
- Actions should be serializable
- Use action creators for consistency
- Keep reducers focused and composable

**Observer**
- Always provide unsubscribe mechanism
- Avoid memory leaks by cleaning up listeners
- Consider using weak references for observers
- Document notification order if it matters

**Command**
- Commands should be self-contained
- Implement reversible operations carefully
- Consider command composition for macros
- Store minimal state for undo

**Factory**
- Use when object creation is complex
- Consider caching created objects
- Implement proper error handling
- Document supported types

**Strategy**
- Define clear strategy interface
- Keep strategies stateless when possible
- Consider strategy composition
- Use dependency injection

### Performance Considerations

**State Updates**
- Use React.memo for expensive components
- Implement shouldComponentUpdate when needed
- Batch state updates in reducers
- Debounce frequent updates in observers

**Memory Management**
- Clean up event listeners in useEffect
- Unsubscribe from observers on unmount
- Clear command history when appropriate
- Avoid circular references

**Code Splitting**
- Lazy load pattern implementations
- Split by route for each application
- Dynamic imports for heavy components
- Consider bundle size per pattern

## Testing Strategies

### Unit Testing

**Models (MVC)**
```typescript
describe('TodoModel', () => {
  it('should add todo', () => {
    const model = new TodoModel();
    model.addTodo('test');
    expect(model.getTodos()).toHaveLength(1);
  });
});
```

**Reducers**
```typescript
describe('todoReducer', () => {
  it('should handle ADD_TODO', () => {
    const state = todoReducer(initialState, { type: 'ADD_TODO', text: 'test' });
    expect(state.todos).toHaveLength(1);
  });
});
```

**Commands**
```typescript
describe('AddTodoCommand', () => {
  it('should be reversible', () => {
    const cmd = new AddTodoCommand(todos, 'test', notify);
    cmd.execute();
    expect(todos).toHaveLength(1);
    cmd.undo();
    expect(todos).toHaveLength(0);
  });
});
```

### Integration Testing

Test pattern interactions, component rendering, and end-to-end workflows for each implementation.

## Project Structure

```
apps/
├── todo-mvc/              # MVC pattern
├── todo-reducer/          # Reducer pattern
├── todo-observable/       # Observer pattern
├── todo-command/          # Command pattern
├── ecommerce-factory/     # Factory pattern
├── ecommerce-strategy/    # Strategy pattern
├── ecommerce-observer/    # Observer in e-commerce
├── dashboard-provider/    # Provider pattern
├── dashboard-hoc/         # HOC pattern
├── dashboard-composition/ # Composition pattern
├── chat-mediator/         # Mediator pattern
└── payment-strategy/      # Strategy in payments
```

## Technology Stack

- Next.js 16 (App Router)
- React 19
- TypeScript 5
- Tailwind CSS 4
- No external state management libraries (pure implementations)

## Contributing

Each pattern implementation should:
- Solve the same problem as other implementations
- Include comprehensive inline documentation
- Follow TypeScript strict mode
- Include pattern explanation in comments
- Demonstrate clear use cases
- Build without errors
- Include relevant tests

## References

### Books
- "Design Patterns: Elements of Reusable Object-Oriented Software" (Gang of Four)
- "JavaScript Patterns" by Stoyan Stefanov
- "Learning JavaScript Design Patterns" by Addy Osmani

### Online Resources
- [Refactoring Guru - Design Patterns](https://refactoring.guru/design-patterns)
- [Patterns.dev](https://www.patterns.dev/)
- [React Patterns](https://reactpatterns.com/)

## Makefile Commands

See all commands: `make help`

**Quick Commands:**
- `make todo` - Run todo-mvc
- `make reducer` - Run todo-reducer
- `make factory` - Run ecommerce-factory
- `make setup` - Initial setup
- `make verify` - Verify all builds
- `make status` - Show repository stats

## License

MIT - Use freely in commercial and personal projects
