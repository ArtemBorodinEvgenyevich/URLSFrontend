# ===========================================
# Base stage - общие зависимости
# ===========================================
FROM node:20-alpine AS base

WORKDIR /app

# Копируем package files
COPY package*.json ./

# ===========================================
# Development stage - для разработки
# ===========================================
FROM base AS development

# Устанавливаем все зависимости (включая dev)
RUN npm install

# Копируем исходный код
COPY . .

# Vite dev server по умолчанию на порту 5173
EXPOSE 5173

# Запускаем dev server с доступом извне (--host)
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]

# ===========================================
# Builder stage - сборка для production
# ===========================================
FROM base AS builder

# Устанавливаем только production зависимости (быстрее)
RUN npm ci --only=production

# Копируем исходный код
COPY . .

# Собираем production build
RUN npm run build

# ===========================================
# Production stage - nginx для отдачи статики
# ===========================================
FROM nginx:alpine AS production

# Копируем собранные файлы из builder
COPY --from=builder /app/dist /usr/share/nginx/html

# Копируем nginx конфигурацию (создадим далее)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Nginx слушает на порту 80
EXPOSE 80

# Запускаем nginx
CMD ["nginx", "-g", "daemon off;"]
