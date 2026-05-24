# Use Node.js LTS version for React Native development
FROM node:18-alpine

# Install Java and Android SDK dependencies
RUN apk add --no-cache openjdk11 wget unzip bash

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Expose Metro bundler port
EXPOSE 8081

# Health check for Metro bundler
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:8081/status || exit 1

# Start Metro bundler
CMD ["npm", "start"]
