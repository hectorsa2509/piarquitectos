# syntax=docker/dockerfile:1

# ---------- Base ----------
FROM node:24-alpine AS base
WORKDIR /app
COPY package.json package-lock.json ./

# ---------- Desarrollo (hot reload) ----------
FROM base AS dev
RUN npm ci
COPY . .
EXPOSE 4321
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]

# ---------- Build estático ----------
FROM base AS build
ARG SITE_URL=https://www.piarquitectos.com.mx
ARG BASE_PATH=/
ENV SITE_URL=${SITE_URL} BASE_PATH=${BASE_PATH}
RUN npm ci
COPY . .
RUN npm run build

# ---------- Producción: Nginx sirviendo el sitio estático ----------
FROM nginx:1.27-alpine AS prod
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://localhost/ >/dev/null || exit 1
