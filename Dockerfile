# Base Image
FROM node:22-alpine

# Working Directory
WORKDIR /app

#  files copy
COPY server.js .
COPY index.html .
COPY package*.json ./

# Dependencies install
RUN npm install

# Project files copy
# COPY . .

# Expose port
EXPOSE 3000

# Start application
CMD ["node", "server.js"]