# Quick Start Guide

## 5-Minute Setup

### Step 1: Clone Repository
```bash
git clone <repository-url>
cd DesignPatternsNextJS
```

### Step 2: Choose an App
Pick which pattern you want to explore:
- **todo-mvc** - Traditional MVC pattern
- **todo-reducer** - Redux-style state management
- **todo-observable** - Event-driven architecture
- **todo-command** - Undo/redo functionality
- **ecommerce-factory** - Dynamic object creation
- **ecommerce-strategy** - Interchangeable algorithms
- **dashboard-provider** - Global state management
- **dashboard-hoc** - Component enhancement

### Step 3: Run the App

**Option A: Using Makefile (Easiest)**
```bash
make dev-todo-mvc
```

**Option B: Using npm**
```bash
cd apps/todo-mvc
npm install
npm run dev
```

### Step 4: Open Browser
Visit http://localhost:3001 (or appropriate port)

## Common Commands

### Run Applications
```bash
make dev-todo-mvc              # MVC pattern
make dev-todo-reducer          # Reducer pattern
make dev-ecommerce-factory     # Factory pattern
make dev-dashboard-provider    # Provider pattern
```

### Install Dependencies
```bash
make install-all               # All apps
make install APP=todo-mvc      # Specific app
```

### Build Applications
```bash
make build-all                 # All apps
make build-todo                # All todo apps
make build APP=todo-mvc        # Specific app
```

### Verify Everything Works
```bash
make verify                    # Build all apps
make status                    # Show statistics
```

## Port Reference

| Application | Pattern | Port |
|-------------|---------|------|
| todo-mvc | MVC | 3001 |
| todo-reducer | Reducer | 3002 |
| todo-observable | Observer | 3003 |
| todo-command | Command | 3004 |
| ecommerce-factory | Factory | 3005 |
| ecommerce-strategy | Strategy | 3006 |
| dashboard-provider | Provider | 3007 |
| dashboard-hoc | HOC | 3008 |

## Learning Path

### Beginner (1 hour)
1. Run `make dev-todo-mvc`
2. Add/complete/delete todos
3. Read `apps/todo-mvc/app/page.tsx`
4. Run `make dev-todo-reducer`
5. Compare the implementations

### Intermediate (2 hours)
1. Read README.md
2. Run all 4 todo apps
3. Compare MVC vs Reducer vs Observer vs Command
4. Read ARCHITECTURE.md sections

### Advanced (4 hours)
1. Read IMPLEMENTATION_GUIDE.md
2. Implement your own pattern
3. Study BEST_PRACTICES.md
4. Deploy an app

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3001
lsof -ti:3001 | xargs kill -9

# Or use different port
cd apps/todo-mvc
npm run dev -- -p 3010
```

### Build Fails
```bash
# Clean and rebuild
make clean APP=todo-mvc
make build APP=todo-mvc
```

### Dependencies Not Installing
```bash
# Use legacy peer deps
cd apps/todo-mvc
npm install --legacy-peer-deps
```

### Node Version Issues
```bash
# Check Node version (need 18+)
node --version

# Use nvm to switch
nvm use 18
```

## Next Steps

After running apps:
1. **Study Code**: Read pattern implementations
2. **Read Docs**: Check ARCHITECTURE.md
3. **Compare Patterns**: Run multiple apps side-by-side
4. **Implement Own**: Use IMPLEMENTATION_GUIDE.md
5. **Deploy**: Follow DEPLOYMENT.md

## Get Help

- **Commands**: `make help`
- **Status**: `make status`
- **Documentation**: See INDEX.md for navigation
- **Issues**: Check troubleshooting section

## Quick Commands Reference

```bash
# Development
make todo                      # Run todo-mvc
make reducer                   # Run todo-reducer
make factory                   # Run ecommerce-factory

# Setup
make setup                     # Initial setup
make install-all              # Install all dependencies

# Building
make build-all                # Build everything
make verify                   # Verify builds work

# Information
make status                   # Repository status
make docs-stats              # Documentation stats
make code-stats              # Code stats
```

## What to Explore

### If You're Learning Patterns
Start with: `make dev-todo-mvc` and `make dev-todo-reducer`  
Read: README.md, ARCHITECTURE.md

### If You're Implementing Patterns
Start with: IMPLEMENTATION_GUIDE.md  
Reference: BEST_PRACTICES.md

### If You're Deploying
Read: DEPLOYMENT.md  
Check: Production checklist in PROJECT_STATUS.md

## Success Checklist

After quick start, you should be able to:
- [ ] Run at least one application
- [ ] See the pattern in action
- [ ] Understand how it works
- [ ] Compare with another pattern
- [ ] Navigate the documentation

## Repository Overview

**8 Working Apps** demonstrating 8 different patterns  
**11 Documentation Files** with 4,694 lines  
**Professional Grade** code ready for production  
**Ready to Use** in your own projects  

Get started in 5 minutes, master patterns in a few hours.
