# Stage 1: Build
FROM node:18-alpine as build
WORKDIR /app

# Clean install dependencies
COPY package*.json ./
RUN npm ci

# Build source
COPY . .
RUN npm run build

# Stage 2: Serve
FROM nginx:alpine

# Copy built assets
COPY --from=build /app/dist /usr/share/nginx/html

# Copy the runtime config script
COPY env.sh /docker-entrypoint.d/env.sh
RUN chmod +x /docker-entrypoint.d/env.sh

# Run script as entrypoint
CMD ["/docker-entrypoint.d/env.sh"]

EXPOSE 80
