.DEFAULT_GOAL := help
IMAGE   ?= piarquitectos
PORT    ?= 8088
SITE_URL ?= https://www.piarquitectos.com.mx

.PHONY: help install dev build preview check clean \
        docker-build docker-run up down logs dev-docker

help: ## Muestra esta ayuda
	@grep -E '^[a-zA-Z_-]+:.*?## ' $(MAKEFILE_LIST) | awk 'BEGIN{FS=":.*?## "}{printf "  \033[36m%-14s\033[0m %s\n", $$1, $$2}'

## --- Local ---
install: ## Instala dependencias
	npm ci

dev: ## Servidor de desarrollo en http://localhost:4321
	npm run dev

build: ## Compila el sitio estático en dist/
	SITE_URL=$(SITE_URL) npm run build

preview: build ## Sirve la build localmente
	npm run preview

check: ## Verificación de tipos de Astro
	npx astro check

clean: ## Borra builds y caché
	rm -rf dist .astro node_modules/.vite

## --- Docker ---
docker-build: ## Construye la imagen de producción
	docker build --target prod --build-arg SITE_URL=$(SITE_URL) -t $(IMAGE):latest .

docker-run: docker-build ## Ejecuta la imagen en http://localhost:$(PORT)
	docker run --rm -p $(PORT):80 --name $(IMAGE) $(IMAGE):latest

up: ## Levanta producción con docker compose (http://localhost:$(PORT))
	SITE_URL=$(SITE_URL) PORT=$(PORT) docker compose up -d --build web

down: ## Detiene los contenedores
	docker compose --profile dev down

logs: ## Logs del contenedor web
	docker compose logs -f web

dev-docker: ## Desarrollo con hot reload dentro de Docker
	docker compose --profile dev up --build dev
