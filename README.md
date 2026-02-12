# Next.js Design Patterns

Professional implementations of design patterns in Next.js. Same application, different patterns - compare architectural approaches directly.

## Applications

### Todo List (4 Pattern Implementations)

Same features: Add, complete, delete, filter todos

| Pattern | Port | Description | When To Use |
|---------|------|-------------|-------------|
| **MVC** | 3001 | Model-View-Controller | Traditional apps, clear separation |
| **Reducer** | 3002 | Redux-style state | Complex state, predictability |
| **Observer** | 3003 | Event-driven pub/sub | Real-time, reactive updates |
| **Command** | 3004 | Reversible operations | Undo/redo, transaction history |

### E-commerce (2 Pattern Implementations)

Same features: Products, cart, checkout, payments

| Pattern | Port | Description | When To Use |
|---------|------|-------------|-------------|
| **Factory** | 3005 | Dynamic object creation | Multiple product types |
| **Strategy** | 3006 | Interchangeable algorithms | Payment/shipping methods |

### Dashboard (2 Pattern Implementations)

Same features: Auth, theme, analytics, user management

| Pattern | Port | Description | When To Use |
|---------|------|-------------|-------------|
| **Provider** | 3007 | Context API state | Global state sharing |
| **HOC** | 3008 | Component enhancement | Cross-cutting concerns |

## Quick Start

```bash
# Install and run any app
make dev-todo-mvc          # http://localhost:3001
make dev-todo-reducer      # http://localhost:3002
make dev-ecommerce-factory # http://localhost:3005

# Or manually
cd apps/todo-mvc
npm install
npm run dev
```

## Makefile Commands

```bash
make help          # Show all commands
make setup         # Install all dependencies
make verify        # Verify all builds pass
make status        # Show statistics
make build-all     # Build all apps
```

**Shortcuts:**
- `make todo` - Run MVC pattern
- `make reducer` - Run Reducer pattern
- `make factory` - Run Factory pattern

## Pattern Comparison

### MVC Pattern
```typescript
class TodoModel { /* data + logic */ }
class TodoController { /* handles actions */ }
function TodoView() { /* React UI */ }
```
**Best for:** Traditional apps, explicit layer separation

### Reducer Pattern
```typescript
type Action = { type: 'ADD_TODO'; text: string };
function todoReducer(state, action) { /* pure function */ }
```
**Best for:** Complex state, predictable updates, time-travel debugging

### Observer Pattern
```typescript
class TodoStore {
  subscribe(listener) { /* ... */ }
  notify() { /* ... */ }
}
```
**Best for:** Event-driven, real-time updates, decoupled components

### Command Pattern
```typescript
class AddTodoCommand {
  execute() { /* ... */ }
  undo() { /* ... */ }
}
```
**Best for:** Undo/redo, transaction management, operation history

### Factory Pattern
```typescript
class ProductFactory {
  createProduct(type) { /* returns appropriate product */ }
}
```
**Best for:** Dynamic object creation, plugin systems

### Strategy Pattern
```typescript
interface PaymentStrategy {
  process(amount) { /* ... */ }
}
```
**Best for:** Runtime algorithm selection, multiple behaviors

### Provider Pattern
```typescript
const AuthContext = createContext();
function useAuth() { return useContext(AuthContext); }
```
**Best for:** Avoiding prop drilling, theme/auth state

### HOC Pattern
```typescript
function withAuth(Component) {
  return function(props) { /* enhanced component */ };
}
```
**Best for:** Component enhancement, cross-cutting concerns

## Architecture Details

See **ARCHITECTURE.md** for:
- Pattern-specific architectures
- Data flow diagrams
- State management strategies
- Performance considerations
- Testing approaches

## Best Practices

See **BEST_PRACTICES.md** for:
- SOLID principles
- Pattern-specific guidelines
- Code examples (good vs bad)
- Performance optimization
- Common pitfalls

## Implementation

See **IMPLEMENTATION_GUIDE.md** for:
- Step-by-step guides
- Pattern templates
- Testing strategies
- Code scaffolding

## Deployment

See **DEPLOYMENT.md** for:
- Platform-specific deployment
- Docker configuration
- CI/CD pipelines
- Environment setup

## Technology Stack

- Next.js 16 (App Router)
- React 19
- TypeScript 5 (strict mode)
- Tailwind CSS 4
- Turbopack

## Repository Structure

```
apps/
├── todo-mvc/              # MVC pattern
├── todo-reducer/          # Reducer pattern
├── todo-observable/       # Observer pattern
├── todo-command/          # Command pattern
├── ecommerce-factory/     # Factory pattern
├── ecommerce-strategy/    # Strategy pattern
├── dashboard-provider/    # Provider pattern
└── dashboard-hoc/         # HOC pattern
```

## Project Status

- Build Status: 8/8 PASSING
- TypeScript: 100% strict mode
- Documentation: Complete
- Quality: Production ready

## Git Structure

Single root repository (no submodules):
- Root `.git/` tracks all apps
- No individual app git repos
- All apps in monorepo

## Contributing

1. Follow existing code structure
2. Maintain pattern purity
3. Update relevant documentation
4. Ensure builds pass
5. Keep it professional

## License

MIT
