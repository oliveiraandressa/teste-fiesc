FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:stable-alpine AS prod
COPY --from=build /app/dist /usr/share/nginx/html
# se usar runtime env injection, copie também o template/env.js aqui
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]