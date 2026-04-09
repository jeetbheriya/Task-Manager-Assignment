# Build stage
FROM node:18-alpine as build-stage

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

# Production stage
FROM alpine:latest
RUN apk add --no-cache busybox-extras
WORKDIR /app
COPY --from=build-stage /app/build /app
EXPOSE 3000

# Simple way to serve static files for this assignment
CMD ["busybox", "httpd", "-f", "-p", "3000", "-h", "/app"]
