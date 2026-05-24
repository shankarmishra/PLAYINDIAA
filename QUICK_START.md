# PlayIndia Project - Quick Start Guide

## Prerequisites
- Node.js 18.x or higher installed locally
- Docker Desktop (optional, for containerized deployment)
- Git installed

## Option 1: Run Locally (Recommended for Development)

### Backend Setup
```powershell
cd backend
npm install
npm run dev
```

### Web Application Setup
```powershell
cd website
npm install
npm run dev
```

### Mobile App Setup
```powershell
cd PlayIndia
npm install
npm start
```

### Run Security Checks (All Components)
```powershell
# Use the PowerShell script
.\check-security.ps1

# Or run individually:
cd backend; npm run security
cd PlayIndia; npm run security
cd website; npm run security
```

## Option 2: Run with Docker (Production Environment)

### Start All Services
```powershell
docker compose up --build
```

Access your applications:
- **Backend API**: http://localhost:3000
- **Web Application**: http://localhost:3001
- **MongoDB**: localhost:27017
- **Redis**: localhost:6379

### Start Development Services Only (MongoDB + Redis)
```powershell
docker compose -f docker-compose.dev.yml up -d
```

Then run apps locally while using Docker databases.

### Stop All Services
```powershell
docker compose down
```

### View Logs
```powershell
# All services
docker compose logs -f

# Specific service
docker compose logs backend
docker compose logs web
docker compose logs mongo
```

## Common Commands

### Security Scans
```powershell
# Full security scan for all components
.\check-security.ps1

# Individual component scans
cd backend && npm run security
cd PlayIndia && npm run security
cd website && npm run security
```

### Docker Management
```powershell
# Build images
docker compose build

# Rebuild and restart
docker compose up --build

# Stop and clean up
docker compose down -v

# View running containers
docker ps

# View all containers
docker ps -a
```

### Local Development
```powershell
# Install dependencies
npm install

# Run development server
npm run dev

# Run tests
npm test

# Run linting
npm run lint
```

## Troubleshooting

### Port Already in Use
If you get "port already in use" errors:
```powershell
# Check what's using the port
netstat -ano | findstr :3000
netstat -ano | findstr :27017
netstat -ano | findstr :6379

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

### Docker Build Issues
```powershell
# Clean Docker cache
docker system prune -a

# Rebuild without cache
docker compose build --no-cache
```

### Database Connection Issues
```powershell
# Check MongoDB is running
docker compose exec mongo mongosh --eval "db.runCommand('ping')"

# Restart MongoDB container
docker compose restart mongo
```

### Permission Issues on Windows
```powershell
# Run PowerShell as Administrator
# Then execute commands
```

## Project Structure
```
PLAYINDIA/
├── backend/           # Node.js API server
├── website/          # Next.js web application
├── PlayIndia/        # React Native mobile app
├── .github/          # GitHub Actions workflows
├── docker-compose.yml       # Production Docker config
├── docker-compose.dev.yml   # Development Docker config
├── check-security.ps1      # Security check script
└── DOCKER_GUIDE.md         # Detailed Docker documentation
```

## Environment Variables

Create `.env` files in each directory as needed:

### backend/.env
```env
MONGODB_URI=mongodb://localhost:27017/playindia
REDIS_HOST=localhost
REDIS_PORT=6379
JWT_SECRET=your_secret_here
PORT=3000
```

### website/.env.local
```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

## Testing the Setup

### Test Backend API
```bash
curl http://localhost:3000/health
```

### Test Web Application
Open browser: http://localhost:3000

### Test MongoDB Connection
```bash
mongosh mongodb://localhost:27017/playindia
```

## Next Steps

1. **Run Security Checks**: `.\check-security.ps1`
2. **Review Documentation**: Read SECURITY_SUMMARY.md
3. **Start Developing**: Run individual components in dev mode
4. **Deploy to Production**: Use Docker Compose or deploy to cloud

## Support & Documentation

- **Docker Guide**: DOCKER_GUIDE.md
- **Security Summary**: SECURITY_SUMMARY.md
- **Security Monitor**: SECURITY_MONITOR.md
- **Implementation Guide**: SECURITY_IMPLEMENTATION.md

## Quick Reference Card

```
Local Dev:     cd [component] && npm install && npm run dev
Docker:        docker compose up --build
Security:      .\check-security.ps1
Stop Docker:   docker compose down
View Logs:     docker compose logs -f
```
