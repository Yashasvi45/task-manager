
# Use Node.js as the base image
FROM node:22-alpine

# Set working directory inside the container
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy application code
COPY . .

# Application listens on port 3000
EXPOSE 3000

# Start the application
CMD ["node", "server.js"]
