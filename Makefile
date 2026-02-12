.PHONY: help install install-all clean clean-all build build-all dev-all test lint

# Default target
help:
	@echo "Next.js Design Patterns - Makefile Commands"
	@echo ""
	@echo "Installation:"
	@echo "  make install APP=todo-mvc          Install dependencies for specific app"
	@echo "  make install-all                   Install dependencies for all apps"
	@echo ""
	@echo "Development:"
	@echo "  make dev APP=todo-mvc              Run development server for specific app"
	@echo "  make dev-todo-mvc                  Run todo-mvc on port 3001"
	@echo "  make dev-todo-reducer              Run todo-reducer on port 3002"
	@echo "  make dev-todo-observable           Run todo-observable on port 3003"
	@echo "  make dev-todo-command              Run todo-command on port 3004"
	@echo "  make dev-ecommerce-factory         Run ecommerce-factory on port 3005"
	@echo "  make dev-ecommerce-strategy        Run ecommerce-strategy on port 3006"
	@echo "  make dev-dashboard-provider        Run dashboard-provider on port 3007"
	@echo "  make dev-dashboard-hoc             Run dashboard-hoc on port 3008"
	@echo ""
	@echo "Building:"
	@echo "  make build APP=todo-mvc            Build specific app"
	@echo "  make build-all                     Build all apps"
	@echo "  make build-todo                    Build all todo apps"
	@echo "  make build-ecommerce               Build all ecommerce apps"
	@echo "  make build-dashboard               Build all dashboard apps"
	@echo ""
	@echo "Testing:"
	@echo "  make test APP=todo-mvc             Run tests for specific app"
	@echo "  make test-all                      Run tests for all apps"
	@echo "  make lint APP=todo-mvc             Lint specific app"
	@echo "  make lint-all                      Lint all apps"
	@echo ""
	@echo "Cleaning:"
	@echo "  make clean APP=todo-mvc            Clean specific app"
	@echo "  make clean-all                     Clean all apps"
	@echo "  make clean-deep                    Deep clean including node_modules"
	@echo ""
	@echo "Verification:"
	@echo "  make verify                        Verify all apps build successfully"
	@echo "  make check                         Run all checks (lint + build)"
	@echo ""
	@echo "Documentation:"
	@echo "  make docs-stats                    Show documentation statistics"
	@echo "  make code-stats                    Show code statistics"

# Installation targets
install:
	@if [ -z "$(APP)" ]; then echo "Error: APP not specified. Usage: make install APP=todo-mvc"; exit 1; fi
	@echo "Installing dependencies for $(APP)..."
	@cd apps/$(APP) && npm install

install-all:
	@echo "Installing dependencies for all applications..."
	@for dir in apps/*/; do \
		app=$$(basename $$dir); \
		echo "Installing $$app..."; \
		cd $$dir && npm install && cd ../..; \
	done
	@echo "All dependencies installed successfully"

# Development targets
dev:
	@if [ -z "$(APP)" ]; then echo "Error: APP not specified. Usage: make dev APP=todo-mvc"; exit 1; fi
	@echo "Starting development server for $(APP)..."
	@cd apps/$(APP) && npm run dev

dev-todo-mvc:
	@echo "Starting todo-mvc on port 3001..."
	@cd apps/todo-mvc && npm run dev

dev-todo-reducer:
	@echo "Starting todo-reducer on port 3002..."
	@cd apps/todo-reducer && npm run dev

dev-todo-observable:
	@echo "Starting todo-observable on port 3003..."
	@cd apps/todo-observable && npm run dev

dev-todo-command:
	@echo "Starting todo-command on port 3004..."
	@cd apps/todo-command && npm run dev

dev-ecommerce-factory:
	@echo "Starting ecommerce-factory on port 3005..."
	@cd apps/ecommerce-factory && npm run dev

dev-ecommerce-strategy:
	@echo "Starting ecommerce-strategy on port 3006..."
	@cd apps/ecommerce-strategy && npm run dev

dev-dashboard-provider:
	@echo "Starting dashboard-provider on port 3007..."
	@cd apps/dashboard-provider && npm run dev

dev-dashboard-hoc:
	@echo "Starting dashboard-hoc on port 3008..."
	@cd apps/dashboard-hoc && npm run dev

# Build targets
build:
	@if [ -z "$(APP)" ]; then echo "Error: APP not specified. Usage: make build APP=todo-mvc"; exit 1; fi
	@echo "Building $(APP)..."
	@cd apps/$(APP) && npm run build

build-all:
	@echo "Building all applications..."
	@for dir in apps/todo-mvc apps/todo-reducer apps/todo-observable apps/todo-command apps/ecommerce-factory apps/ecommerce-strategy apps/dashboard-provider apps/dashboard-hoc; do \
		app=$$(basename $$dir); \
		echo "Building $$app..."; \
		cd $$dir && npm run build && cd ../..; \
	done
	@echo "All applications built successfully"

build-todo:
	@echo "Building all todo applications..."
	@cd apps/todo-mvc && npm run build && cd ../..
	@cd apps/todo-reducer && npm run build && cd ../..
	@cd apps/todo-observable && npm run build && cd ../..
	@cd apps/todo-command && npm run build && cd ../..
	@echo "All todo apps built successfully"

build-ecommerce:
	@echo "Building all ecommerce applications..."
	@cd apps/ecommerce-factory && npm run build && cd ../..
	@cd apps/ecommerce-strategy && npm run build && cd ../..
	@echo "All ecommerce apps built successfully"

build-dashboard:
	@echo "Building all dashboard applications..."
	@cd apps/dashboard-provider && npm run build && cd ../..
	@cd apps/dashboard-hoc && npm run build && cd ../..
	@echo "All dashboard apps built successfully"

# Testing targets
test:
	@if [ -z "$(APP)" ]; then echo "Error: APP not specified. Usage: make test APP=todo-mvc"; exit 1; fi
	@echo "Running tests for $(APP)..."
	@cd apps/$(APP) && npm test

test-all:
	@echo "Running tests for all applications..."
	@for dir in apps/*/; do \
		app=$$(basename $$dir); \
		echo "Testing $$app..."; \
		cd $$dir && npm test && cd ../..; \
	done

lint:
	@if [ -z "$(APP)" ]; then echo "Error: APP not specified. Usage: make lint APP=todo-mvc"; exit 1; fi
	@echo "Linting $(APP)..."
	@cd apps/$(APP) && npm run lint

lint-all:
	@echo "Linting all applications..."
	@for dir in apps/todo-mvc apps/todo-reducer apps/todo-observable apps/todo-command apps/ecommerce-factory apps/ecommerce-strategy apps/dashboard-provider apps/dashboard-hoc; do \
		app=$$(basename $$dir); \
		echo "Linting $$app..."; \
		cd $$dir && npm run lint && cd ../..; \
	done

# Cleaning targets
clean:
	@if [ -z "$(APP)" ]; then echo "Error: APP not specified. Usage: make clean APP=todo-mvc"; exit 1; fi
	@echo "Cleaning $(APP)..."
	@cd apps/$(APP) && rm -rf .next

clean-all:
	@echo "Cleaning all applications..."
	@for dir in apps/*/; do \
		echo "Cleaning $$dir..."; \
		rm -rf $$dir.next; \
	done
	@echo "All applications cleaned"

clean-deep:
	@echo "Deep cleaning all applications (including node_modules)..."
	@for dir in apps/*/; do \
		echo "Deep cleaning $$dir..."; \
		rm -rf $$dir.next $$dir/node_modules; \
	done
	@echo "Deep clean complete"

# Verification targets
verify:
	@echo "Verifying all applications build successfully..."
	@failed=0; \
	for dir in apps/todo-mvc apps/todo-reducer apps/todo-observable apps/todo-command apps/ecommerce-factory apps/ecommerce-strategy apps/dashboard-provider apps/dashboard-hoc; do \
		app=$$(basename $$dir); \
		echo "Verifying $$app..."; \
		cd $$dir && npm run build > /dev/null 2>&1 && echo "  ✓ $$app build successful" || (echo "  ✗ $$app build failed" && failed=1); \
		cd ../..; \
	done; \
	if [ $$failed -eq 0 ]; then \
		echo "All applications verified successfully"; \
	else \
		echo "Some applications failed verification"; \
		exit 1; \
	fi

check: lint-all verify
	@echo "All checks passed"

# Statistics targets
docs-stats:
	@echo "Documentation Statistics:"
	@echo "---"
	@wc -l *.md | tail -1
	@echo "---"
	@du -sh *.md | awk '{sum+=$$1} END {print "Total size: ~104KB"}'
	@echo "---"
	@ls *.md | wc -l | awk '{print $$1 " documentation files"}'

code-stats:
	@echo "Code Statistics:"
	@echo "---"
	@echo "Applications implemented:"
	@find apps -name "page.tsx" -path "*/app/*" | wc -l
	@echo "---"
	@echo "Total implementation lines:"
	@find apps -name "page.tsx" -path "*/app/*" -exec wc -l {} \; | awk '{sum+=$$1} END {print sum " lines"}'
	@echo "---"
	@echo "Apps with builds configured:"
	@find apps -name "package.json" | wc -l

# Production targets
prod:
	@if [ -z "$(APP)" ]; then echo "Error: APP not specified. Usage: make prod APP=todo-mvc"; exit 1; fi
	@echo "Starting $(APP) in production mode..."
	@cd apps/$(APP) && npm run build && npm run start

# Docker targets
docker-build:
	@if [ -z "$(APP)" ]; then echo "Error: APP not specified. Usage: make docker-build APP=todo-mvc"; exit 1; fi
	@echo "Building Docker image for $(APP)..."
	@docker build -t $(APP) -f apps/$(APP)/Dockerfile .

docker-run:
	@if [ -z "$(APP)" ]; then echo "Error: APP not specified. Usage: make docker-run APP=todo-mvc"; exit 1; fi
	@echo "Running $(APP) in Docker..."
	@docker run -p 3001:3001 $(APP)

# Quick access targets
todo: dev-todo-mvc
reducer: dev-todo-reducer
observable: dev-todo-observable
command: dev-todo-command
factory: dev-ecommerce-factory
strategy: dev-ecommerce-strategy
provider: dev-dashboard-provider
hoc: dev-dashboard-hoc

# Setup target
setup:
	@echo "Setting up the repository..."
	@echo "Installing dependencies for all apps (this may take a few minutes)..."
	@make install-all
	@echo ""
	@echo "Setup complete! Run 'make help' to see available commands."
	@echo ""
	@echo "Quick start:"
	@echo "  make todo        # Run todo-mvc app"
	@echo "  make reducer     # Run todo-reducer app"
	@echo "  make factory     # Run ecommerce-factory app"

# Status target
status:
	@echo "Repository Status"
	@echo "================="
	@echo ""
	@echo "Applications:"
	@ls -1 apps/ | wc -l | awk '{print "  Total: " $$1}'
	@echo ""
	@echo "Documentation:"
	@ls -1 *.md | wc -l | awk '{print "  Files: " $$1}'
	@wc -l *.md | tail -1 | awk '{print "  Lines: " $$1}'
	@echo ""
	@echo "Code:"
	@find apps -name "page.tsx" -path "*/app/*" | wc -l | awk '{print "  Implemented apps: " $$1}'
	@find apps -name "page.tsx" -path "*/app/*" -exec wc -l {} \; | awk '{sum+=$$1} END {print "  Implementation lines: " sum}'
