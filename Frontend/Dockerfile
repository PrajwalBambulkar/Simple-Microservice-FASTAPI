# Stage 1: build
FROM node:18-bullseye AS build
WORKDIR /app

COPY package.json package-lock.json ./

# Install dependencies with unsafe-perm
RUN npm install --unsafe-perm

COPY . .

# Fix executable permissions for react-scripts
RUN chmod -R 755 ./node_modules/.bin

# Build the app
RUN npm run build

# Stage 2: runtime
FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

