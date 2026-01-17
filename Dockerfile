# Base image, use the official Node.js slim image v24
FROM node:24-slim

# Set the working directory inside the container
WORKDIR /root

# Copy package.json and package-lock.json to the working directory
COPY package*.json .

# Install project dependencies
RUN npm install

# Copy the rest of the application code to the working directory
COPY . .

# Expose port 5173 for the application
EXPOSE 5173

# Set environment variable for the image base URL
ENV VITE_IMAGE_BASE_URL=http://localhost:5000/sound-crafters/api/v1/

# Command to run the development server
CMD ["npm", "run", "dev"]
