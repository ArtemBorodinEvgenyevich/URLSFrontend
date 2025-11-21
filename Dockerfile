# ===========================================
# Base stage - общие зависимости
# ===========================================
FROM node:20-alpine AS base

WORKDIR /app

# Копируем package files
COPY package.json ./

# ===========================================
# Development stage - для разработки
# ===========================================
FROM base AS development

ARG VITE_API_URL=http://localhost:9091

# Устанавливаем все зависимости (включая dev)
RUN npm install

# Копируем исходный код
COPY . .

# Vite dev server по умолчанию на порту 5173
EXPOSE 5173

# Запускаем dev server с доступом извне (--host)
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]

