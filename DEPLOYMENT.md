# Deployment Guide

## 🚀 Deployment Options

### Option 1: Heroku (Recommended for Quick Deployment)

#### Prerequisites
- Heroku CLI installed
- Git repository
- PostgreSQL addon

#### Steps

1. **Create Heroku App**
   ```bash
   heroku create your-kanban-app
   ```

2. **Add PostgreSQL Addon**
   ```bash
   heroku addons:create heroku-postgresql:hobby-dev
   ```

3. **Set Environment Variables**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set JWT_SECRET=your-production-jwt-secret
   heroku config:set FRONTEND_URL=https://your-kanban-app.herokuapp.com
   ```

4. **Build and Deploy**
   ```bash
   # Build frontend
   cd frontend
   npm run build
   cd ..
   
   # Deploy to Heroku
   git add .
   git commit -m "Deploy to production"
   git push heroku main
   ```

5. **Run Database Migrations**
   ```bash
   heroku run npm run migrate
   ```

### Option 2: Vercel + Railway

#### Frontend (Vercel)
1. Connect your GitHub repository to Vercel
2. Set build command: `cd frontend && npm run build`
3. Set output directory: `frontend/build`
4. Add environment variable: `REACT_APP_API_URL=https://your-backend.railway.app/api`

#### Backend (Railway)
1. Connect your GitHub repository to Railway
2. Set start command: `npm start`
3. Add PostgreSQL service
4. Set environment variables:
   - `NODE_ENV=production`
   - `JWT_SECRET=your-production-jwt-secret`
   - `FRONTEND_URL=https://your-frontend.vercel.app`

### Option 3: DigitalOcean App Platform

#### Steps
1. Create a new app on DigitalOcean
2. Connect your GitHub repository
3. Configure build settings:
   - Build command: `cd frontend && npm run build`
   - Run command: `cd backend && npm start`
4. Add PostgreSQL database
5. Set environment variables

### Option 4: AWS (Advanced)

#### Using AWS Elastic Beanstalk
1. Create Elastic Beanstalk application
2. Upload your application
3. Configure RDS PostgreSQL database
4. Set environment variables
5. Configure load balancer and auto-scaling

#### Using AWS ECS with Docker
1. Create Dockerfile for the application
2. Push to ECR
3. Create ECS cluster
4. Configure RDS database
5. Set up load balancer

## 🐳 Docker Deployment

### Create Dockerfile
```dockerfile
# Multi-stage build
FROM node:18-alpine AS frontend-build
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm ci --only=production
COPY frontend/ ./
RUN npm run build

FROM node:18-alpine AS backend-build
WORKDIR /app/backend
COPY backend/package*.json ./
RUN npm ci --only=production
COPY backend/ ./

FROM node:18-alpine AS production
WORKDIR /app
COPY --from=backend-build /app/backend ./
COPY --from=frontend-build /app/frontend/build ./public
EXPOSE 5000
CMD ["npm", "start"]
```

### Docker Compose
```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
      - DB_HOST=postgres
      - DB_PORT=5432
      - DB_NAME=kanban_db
      - DB_USER=postgres
      - DB_PASSWORD=password
    depends_on:
      - postgres

  postgres:
    image: postgres:15
    environment:
      - POSTGRES_DB=kanban_db
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=password
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

## 🔧 Environment Variables

### Production Environment Variables
```bash
# Database
DB_HOST=your-database-host
DB_PORT=5432
DB_NAME=kanban_production
DB_USER=your-db-user
DB_PASSWORD=your-db-password

# Server
NODE_ENV=production
PORT=5000

# Security
JWT_SECRET=your-super-secure-jwt-secret
JWT_EXPIRES_IN=7d

# CORS
FRONTEND_URL=https://your-frontend-domain.com
```

## 📊 Performance Optimization

### Frontend Optimizations
- Enable gzip compression
- Use CDN for static assets
- Implement service workers for caching
- Optimize images and assets
- Use React.memo for expensive components

### Backend Optimizations
- Enable database connection pooling
- Implement Redis for session storage
- Use compression middleware
- Set up proper logging
- Implement rate limiting

### Database Optimizations
- Add proper indexes
- Use connection pooling
- Implement read replicas for scaling
- Set up database monitoring

## 🔒 Security Considerations

### Production Security
- Use HTTPS everywhere
- Set secure headers with Helmet
- Implement rate limiting
- Use environment variables for secrets
- Regular security updates
- Database access restrictions
- CORS configuration

### Authentication (Future Enhancement)
- Implement JWT authentication
- Add user registration/login
- Implement role-based access control
- Add password reset functionality
- Use secure password hashing

## 📈 Monitoring and Logging

### Application Monitoring
- Set up error tracking (Sentry)
- Implement performance monitoring
- Use application logs
- Set up health checks
- Monitor database performance

### Logging Strategy
- Structured logging with Winston
- Log levels: error, warn, info, debug
- Centralized log aggregation
- Log rotation and cleanup
- Security event logging

## 🚀 CI/CD Pipeline

### GitHub Actions Example
```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: |
          npm install
          cd frontend && npm install
          cd ../backend && npm install
      
      - name: Build frontend
        run: cd frontend && npm run build
      
      - name: Run tests
        run: npm test
      
      - name: Deploy to Heroku
        uses: akhileshns/heroku-deploy@v3.12.12
        with:
          heroku_api_key: ${{secrets.HEROKU_API_KEY}}
          heroku_app_name: "your-kanban-app"
          heroku_email: "your-email@example.com"
```

## 📋 Pre-Deployment Checklist

- [ ] All tests passing
- [ ] Environment variables configured
- [ ] Database migrations ready
- [ ] Frontend build successful
- [ ] Security headers configured
- [ ] CORS settings correct
- [ ] Error handling implemented
- [ ] Logging configured
- [ ] Performance optimized
- [ ] Documentation updated

## 🆘 Troubleshooting

### Common Deployment Issues

1. **Build Failures**
   - Check Node.js version compatibility
   - Verify all dependencies are installed
   - Check for TypeScript errors

2. **Database Connection Issues**
   - Verify database credentials
   - Check network connectivity
   - Ensure database is accessible

3. **CORS Errors**
   - Verify FRONTEND_URL environment variable
   - Check CORS configuration in server.js

4. **Static File Serving**
   - Ensure frontend build is in correct directory
   - Check static file middleware configuration

### Debug Commands
```bash
# Check application logs
heroku logs --tail

# Run database migrations
heroku run npm run migrate

# Check environment variables
heroku config

# Access database
heroku pg:psql
```

## 📞 Support

For deployment issues:
- Check the troubleshooting section
- Review environment variable configuration
- Verify database connectivity
- Check application logs
- Ensure all dependencies are installed
