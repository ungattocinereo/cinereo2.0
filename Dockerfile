# Dockerfile для Cinereo Portfolio
FROM node:18-alpine AS base

# Установка зависимостей
FROM base AS deps
WORKDIR /app

# Копируем файлы зависимостей
COPY package.json package-lock.json* ./

# Устанавливаем зависимости
RUN npm ci

# Билд приложения
FROM base AS builder
WORKDIR /app

# Копируем зависимости из предыдущего этапа
COPY --from=deps /app/node_modules ./node_modules

# Копируем исходники
COPY . .

# Собираем Astro сайт
RUN npm run build

# Production образ
FROM base AS runner
WORKDIR /app

# Создаем non-root пользователя
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 astro

# Копируем только необходимые файлы
COPY --from=builder --chown=astro:nodejs /app/dist ./dist
COPY --from=builder --chown=astro:nodejs /app/package.json ./

USER astro

EXPOSE 4321

ENV HOST=0.0.0.0
ENV PORT=4321

# Используем встроенный preview сервер Astro
CMD ["npm", "run", "preview", "--", "--host", "0.0.0.0", "--port", "4321"]
