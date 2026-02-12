# Deployment Guide

## Overview

Each application in this repository can be deployed independently. This guide covers deployment strategies for all major platforms.

## Prerequisites

- Node.js 18+
- npm or yarn
- Git repository
- Platform account (Vercel, Netlify, etc.)

## Platform-Specific Deployment

### Vercel (Recommended for Next.js)

**Deploy Single Application:**
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy specific app
cd apps/todo-mvc
vercel deploy --prod

# Or use Vercel dashboard
# 1. Import repository
# 2. Set root directory to apps/todo-mvc
# 3. Deploy
```

**Environment Variables:**
```bash
# Set in Vercel dashboard or CLI
vercel env add NEXT_PUBLIC_API_URL production
```

**Configuration:**
Create `apps/todo-mvc/vercel.json`:
```json
{
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "nextjs",
  "outputDirectory": ".next"
}
```

### Netlify

**Deploy Single Application:**
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
cd apps/todo-reducer
netlify deploy --prod

# Or use Netlify dashboard
# 1. Import repository
# 2. Set base directory to apps/todo-reducer
# 3. Build command: npm run build
# 4. Publish directory: .next
```

**Configuration:**
Create `apps/todo-reducer/netlify.toml`:
```toml
[build]
  base = "apps/todo-reducer"
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

### AWS Amplify

**Deploy Configuration:**
```yaml
version: 1
applications:
  - appRoot: apps/todo-observable
    frontend:
      phases:
        preBuild:
          commands:
            - npm install
        build:
          commands:
            - npm run build
      artifacts:
        baseDirectory: .next
        files:
          - '**/*'
```

### Docker Deployment

**Dockerfile for Single App:**
```dockerfile
FROM node:18-alpine AS base

# Install dependencies
FROM base AS deps
WORKDIR /app
COPY apps/todo-mvc/package*.json ./
RUN npm install

# Build application
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY apps/todo-mvc ./
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

USER nextjs

EXPOSE 3001

ENV PORT 3001

CMD ["npm", "start"]
```

**Build and Run:**
```bash
docker build -t todo-mvc -f Dockerfile.todo-mvc .
docker run -p 3001:3001 todo-mvc
```

### Docker Compose (Multiple Apps)

**docker-compose.yml:**
```yaml
version: '3.8'

services:
  todo-mvc:
    build:
      context: .
      dockerfile: apps/todo-mvc/Dockerfile
    ports:
      - "3001:3001"
    environment:
      - NODE_ENV=production

  todo-reducer:
    build:
      context: .
      dockerfile: apps/todo-reducer/Dockerfile
    ports:
      - "3002:3002"
    environment:
      - NODE_ENV=production

  ecommerce-factory:
    build:
      context: .
      dockerfile: apps/ecommerce-factory/Dockerfile
    ports:
      - "3005:3005"
    environment:
      - NODE_ENV=production

  dashboard-provider:
    build:
      context: .
      dockerfile: apps/dashboard-provider/Dockerfile
    ports:
      - "3007:3007"
    environment:
      - NODE_ENV=production
```

**Run All Apps:**
```bash
docker-compose up -d
```

## Environment Configuration

### Development Environment

**apps/[app-name]/.env.local:**
```bash
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_APP_NAME=todo-mvc
NODE_ENV=development
```

### Production Environment

**Required Variables:**
```bash
NEXT_PUBLIC_API_URL=https://api.production.com
NODE_ENV=production
```

**Optional Variables:**
```bash
NEXT_PUBLIC_ANALYTICS_ID=your-analytics-id
NEXT_PUBLIC_SENTRY_DSN=your-sentry-dsn
```

## Build Optimization

### Production Build

```bash
cd apps/todo-mvc

# Clean previous builds
rm -rf .next

# Build with optimizations
npm run build

# Analyze bundle
npm install -g @next/bundle-analyzer
ANALYZE=true npm run build
```

### Build Configuration

**next.config.ts:**
```typescript
import type { NextConfig } from 'next';

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  
  // Image optimization
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60,
  },
  
  // Compiler options
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  
  // Headers
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          }
        ]
      }
    ];
  }
};

export default config;
```

## Monitoring and Analytics

### Error Tracking

**Sentry Integration:**
```typescript
// apps/todo-mvc/app/error.tsx
'use client';

import * as Sentry from '@sentry/nextjs';
import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <div>
      <h2>Something went wrong</h2>
      <button onClick={reset}>Try again</button>
    </div>
  );
}
```

### Performance Monitoring

**Web Vitals:**
```typescript
// apps/todo-mvc/app/layout.tsx
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

## CI/CD Pipeline

### GitHub Actions

**.github/workflows/deploy.yml:**
```yaml
name: Deploy Applications

on:
  push:
    branches: [main]

jobs:
  deploy-todo-mvc:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        working-directory: apps/todo-mvc
        run: npm install
      
      - name: Build
        working-directory: apps/todo-mvc
        run: npm run build
      
      - name: Deploy to Vercel
        working-directory: apps/todo-mvc
        run: vercel deploy --prod --token=${{ secrets.VERCEL_TOKEN }}
```

### Testing Before Deployment

```bash
# Run builds
npm run build:all

# Check TypeScript
cd apps/todo-mvc && tsc --noEmit

# Run linter
cd apps/todo-mvc && npm run lint

# Run tests
cd apps/todo-mvc && npm test
```

## Domain Configuration

### Multiple Domains

Deploy each pattern to its own subdomain:

- `todo-mvc.patterns.com` - Port 3001
- `todo-reducer.patterns.com` - Port 3002
- `todo-observable.patterns.com` - Port 3003
- `todo-command.patterns.com` - Port 3004
- `ecommerce-factory.patterns.com` - Port 3005
- `ecommerce-strategy.patterns.com` - Port 3006
- `dashboard-provider.patterns.com` - Port 3007
- `dashboard-hoc.patterns.com` - Port 3008

### Nginx Configuration

```nginx
server {
    listen 80;
    server_name todo-mvc.patterns.com;
    
    location / {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# Repeat for other apps with different ports
```

## Scaling Strategies

### Horizontal Scaling

Use load balancers for high-traffic patterns:

```bash
# PM2 for Node.js process management
npm install -g pm2

# Start multiple instances
cd apps/todo-mvc
pm2 start npm --name "todo-mvc" -- start -i max

# Monitor
pm2 monit
```

### CDN Configuration

Cloudflare, AWS CloudFront, or Vercel Edge for static assets:

```typescript
// next.config.ts
const config: NextConfig = {
  assetPrefix: process.env.CDN_URL || '',
};
```

## Rollback Strategy

### Version Control

Tag each deployment:
```bash
git tag -a v1.0.0 -m "Production release"
git push origin v1.0.0
```

### Rollback Command

```bash
# Revert to previous version
vercel rollback

# Or redeploy previous commit
git checkout v0.9.0
cd apps/todo-mvc
vercel deploy --prod
```

## Health Checks

### Endpoint Monitoring

```typescript
// apps/todo-mvc/app/api/health/route.ts
export async function GET() {
  return Response.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    version: process.env.npm_package_version
  });
}
```

### Monitoring Service

Use UptimeRobot, Pingdom, or custom:
```bash
# Check health
curl https://todo-mvc.patterns.com/api/health
```

## Security Considerations

### Headers

```typescript
// next.config.ts
async headers() {
  return [
    {
      source: '/:path*',
      headers: [
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }
      ]
    }
  ];
}
```

### HTTPS Configuration

All production deployments should use HTTPS. Most platforms (Vercel, Netlify) provide this automatically.

## Troubleshooting

### Build Failures

```bash
# Clear cache
rm -rf .next node_modules
npm install
npm run build
```

### Port Conflicts

```bash
# Check port usage
lsof -i :3001

# Kill process
kill -9 <PID>
```

### Memory Issues

```bash
# Increase Node.js memory
NODE_OPTIONS=--max_old_space_size=4096 npm run build
```

## Production Checklist

- [ ] All builds pass successfully
- [ ] TypeScript strict mode enabled
- [ ] No console errors
- [ ] Error boundaries implemented
- [ ] Loading states handled
- [ ] Mobile responsive
- [ ] Accessibility tested
- [ ] Performance optimized
- [ ] Security headers configured
- [ ] Analytics integrated
- [ ] Error tracking setup
- [ ] Environment variables configured
- [ ] HTTPS enabled
- [ ] CDN configured
- [ ] Monitoring enabled

## Support

For deployment issues:
1. Check application logs
2. Review build output
3. Verify environment variables
4. Test locally first
5. Consult platform documentation

## Backup Strategy

### Code Backup
```bash
# Repository on GitHub
git remote add origin https://github.com/user/repo.git
git push -u origin main
```

### Database Backup
If adding databases to patterns:
```bash
# Automated backups
# Configure in your hosting platform
# Most platforms offer automatic backups
```

## Cost Optimization

### Serverless Deployment

Next.js on Vercel uses serverless functions - only pay for usage.

### Static Export

For patterns without server features:
```bash
# next.config.ts
output: 'export'

# Build static files
npm run build

# Deploy to any static host
```

## Multi-Region Deployment

Deploy to multiple regions for global performance:

```bash
# Vercel: Automatic edge deployment
# AWS: Use CloudFront + S3
# Custom: Use GeoDNS + regional servers
```
