# PlayIndia Project - Docker Configuration Guide

## Overview
This guide provides comprehensive instructions for running the PlayIndia project using Docker and Docker Compose.

## Prerequisites
- Docker Desktop installed on your system
- Docker Compose (included with Docker Desktop)
- At least 4GB of RAM allocated to Docker
- Node.js 18.x (for local development)

## Project Structure
```
PLAYINDIA/
├── backend/           # Node.js API server
├── website/          # Next.js web application
├── PlayIndia/        # React Native mobile app
├── docker-compose.yml       # Production configuration
└── docker-compose.dev.yml   # Development configuration
```

## Quick Start

### Option 1: Run All Services (Production)
```bash
# Build and start all services
docker compose up --build

# Access services:
# - Backend API: http://localhost:3000
# - Web App: http://localhost:3001
# - MongoDB: localhost:27017
# - Redis: localhost:6379
```

### Option 2: Run Development Services Only
```bash
# Start only MongoDB and Redis for local development
docker compose -f docker-compose.dev.yml up -d

# Stop development services
docker compose -f docker-compose.dev.yml down
```

### Option 3: Run Individual Components

#### Backend Only
```bash
cd backend
docker build -t playindia-backend .
docker run -p 3000:3000 playindia-backend
```

#### Web Application Only
```bash
cd website
docker build -t playindia-web .
docker run -p 3001:3000 playindia-web
```

#### Mobile App (Metro Bundler)
```bash
cd PlayIndia
docker build -t playindia-mobile .
docker run -p 8081:8081 playindia-mobile
```

## Docker Commands Reference

### Building Images
```bash
# Build all services
docker compose build

# Build specific service
docker compose build backend
docker compose build web
```

### Running Containers
```bash
# Start all services
docker compose up

# Start in detached mode (background)
docker compose up -d

# Start specific service
docker compose up backend
```

### Stopping Containers
```bash
# Stop all services
docker compose down

# Stop and remove volumes (data will be lost!)
docker compose down -v

# Stop specific service
docker compose stop backend
```

### Viewing Logs
```bash
# View all logs
docker compose logs

# View logs for specific service
docker compose logs backend
docker compose logs mongo

# Follow logs in real-time
docker compose logs -f
```

### Managing Containers
```bash
# List running containers
docker ps

# List all containers (including stopped)
docker ps -a

# Remove container
docker rm <container_id>

# Restart container
docker restart <container_id>
```

### Managing Images
```bash
# List images
docker images

# Remove image
docker rmi <image_id>

# Remove unused images
docker image prune -a
```

## Environment Variables

### Backend Environment Variables
Create `backend/.env.docker`:
```env
NODE_ENV=production
MONGODB_URI=mongodb://mongo:27017/playindia
REDIS_HOST=redis
REDIS_PORT=6379
PORT=3000
JWT_SECRET=your_jwt_secret_here
```

### Web App Environment Variables
Create `website/.env.docker`:
```env
NODE_ENV=production
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

## Data Persistence

### Volumes
The following volumes are created for data persistence:
- `mongodb-data`: MongoDB database files
- `mongodb-config`: MongoDB configuration
- `redis-data`: Redis data (AOF persistence)
- `uploads-volume`: Backend file uploads

### Backup Data
```bash
# Backup MongoDB data
docker run --rm \
  -v playindia_mongodb-data:/data/db \
  -v $(pwd):/backup \
  mongo mongodump --out /backup/mongodb-backup

# Restore MongoDB data
docker run --rm \
  -v playindia_mongodb-data:/data/db \
  -v $(pwd):/backup \
  mongo mongorestore /backup/mongodb-backup
```

## Health Checks

All services include health checks:
- **Backend**: Checks `/health` endpoint
- **Web App**: Checks root endpoint
- **MongoDB**: Runs ping command
- **Redis**: Runs ping command

View health status:
```bash
docker compose ps
```

## Networking

Services communicate through the `playindia-network` bridge network:
- Backend connects to MongoDB at `mongodb://mongo:27017`
- Backend connects to Redis at `redis://redis:6379`
- Web app connects to Backend at `http://backend:3000`

## Troubleshooting

### Container Won't Start
```bash
# Check logs
docker compose logs backend

# Check if ports are available
netstat -ano | findstr :3000
netstat -ano | findstr :27017
```

### Database Connection Issues
```bash
# Verify MongoDB is running
docker compose exec mongo mongosh --eval "db.runCommand('ping')"

# Check MongoDB logs
docker compose logs mongo
```

### Performance Issues
```bash
# Check resource usage
docker stats

# Increase Docker memory allocation in Docker Desktop settings
```

### Clean Up
```bash
# Remove all containers, networks, and volumes
docker compose down -v

# Remove all Docker resources
docker system prune -a --volumes
```

## Security Best Practices

1. **Never commit sensitive data** - Use `.env` files and add them to `.gitignore`
2. **Use secrets management** in production
3. **Keep images updated** - Regularly rebuild images with security patches
4. **Scan images for vulnerabilities**:
   ```bash
   docker scan playindia-backend
   ```
5. **Run as non-root user** - Consider adding USER directive in Dockerfile

## Production Deployment

For production deployment:

1. Set proper environment variables
2. Use production-grade secrets management
3. Configure proper logging
4. Set up monitoring and alerting
5. Use a reverse proxy (nginx, traefik)
6. Enable SSL/TLS
7. Configure backup strategies
8. Set up auto-scaling if needed

## Common Issues and Solutions

### Issue: Port Already in Use
```bash
# Change port mapping in docker-compose.yml
ports:
  - "3001:3000"  # Use different host port
```

### Issue: Permission Denied on Volumes
```bash
# Fix ownership
docker compose exec backend chown -R node:node /app
```

### Issue: Slow Builds
```bash
# Use build cache
docker build --cache-from playindia-backend -t playindia-backend .
```

## Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Node.js Docker Best Practices](https://nodejs.org/en/docs/guides/nodejs-docker-webapp/)
- [MongoDB Docker Hub](https://hub.docker.com/_/mongo)
- [Redis Docker Hub](https://hub.docker.com/_/redis)

## Support

For issues or questions:
1. Check logs: `docker compose logs`
2. Review this documentation
3. Check Docker Desktop dashboard
4. Review application-specific documentation