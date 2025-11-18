# Docker Setup для Cinereo Portfolio

Подробная документация по использованию Docker для разработки и деплоя.

## 📋 Требования

- Docker 20.10+
- Docker Compose 2.0+

## 🏗️ Архитектура

Проект использует multi-stage Docker build:

1. **base** - базовый образ с Node.js 18 Alpine
2. **deps** - установка зависимостей
3. **builder** - сборка Astro приложения
4. **runner** - финальный production образ

## 🚀 Быстрый старт

### Development

```bash
# Запуск dev-сервера
docker-compose up dev

# В фоновом режиме
docker-compose up -d dev

# Просмотр логов
docker-compose logs -f dev
```

Сайт доступен на `http://localhost:4321` с hot reload.

### Production

```bash
# Сборка и запуск
docker-compose up --build web

# В фоновом режиме
docker-compose up -d --build web
```

## 📦 Docker Compose сервисы

### `dev` - Development сервис

- **Image**: `node:18-alpine`
- **Volumes**: Монтирует текущую директорию в `/app`
- **Порт**: `4321`
- **Hot Reload**: Да
- **Использование**: Для разработки с автоперезагрузкой

```bash
docker-compose up dev
```

### `web` - Production сервис

- **Build**: Multi-stage Dockerfile
- **Порт**: `4321`
- **Hot Reload**: Нет
- **Использование**: Для тестирования production сборки

```bash
docker-compose up --build web
```

## 🔧 Полезные команды

### Управление контейнерами

```bash
# Запустить конкретный сервис
docker-compose up dev
docker-compose up web

# Остановить все сервисы
docker-compose down

# Остановить и удалить volumes
docker-compose down -v

# Перезапустить сервис
docker-compose restart dev
```

### Выполнение команд

```bash
# Установить зависимости
docker-compose run --rm dev npm install

# Добавить новый пакет
docker-compose run --rm dev npm install <package-name>

# Запустить сборку
docker-compose run --rm dev npm run build

# Запустить type check
docker-compose run --rm dev npm run astro check

# Получить shell внутри контейнера
docker-compose run --rm dev sh
```

### Логи и дебаг

```bash
# Просмотр логов
docker-compose logs -f dev

# Просмотр последних 100 строк
docker-compose logs --tail=100 dev

# Инспекция контейнера
docker inspect cinereo-dev
```

### Очистка

```bash
# Удалить все остановленные контейнеры
docker-compose rm

# Очистить неиспользуемые images
docker image prune -a

# Полная очистка (осторожно!)
docker system prune -a --volumes
```

## 🏭 Production деплой

### Сборка production образа

```bash
# Собрать образ
docker build -t cinereo-portfolio:latest .

# Запустить production контейнер
docker run -p 4321:4321 cinereo-portfolio:latest
```

### Multi-platform сборка

Для деплоя на разные архитектуры (ARM, x86):

```bash
# Настроить buildx
docker buildx create --use

# Собрать для нескольких платформ
docker buildx build \
  --platform linux/amd64,linux/arm64 \
  -t cinereo-portfolio:latest \
  --push .
```

## 🔒 Безопасность

### Non-root пользователь

Production образ использует non-root пользователя `astro:nodejs` (UID/GID 1001).

### .dockerignore

Файл `.dockerignore` исключает:
- `node_modules/`
- `.env` файлы
- Временные файлы
- IDE настройки

## 📊 Оптимизация

### Размер образа

Production образ оптимизирован:
- Multi-stage build (только необходимые файлы)
- Alpine Linux (минимальный размер)
- Только production зависимости

```bash
# Проверить размер образа
docker images cinereo-portfolio
```

### Build cache

Docker использует layer caching для ускорения сборки:

```bash
# Сборка без кэша
docker-compose build --no-cache web

# Принудительная пересборка
docker-compose up --build --force-recreate web
```

## 🐛 Troubleshooting

### Порт уже занят

```bash
# Найти процесс на порту 4321
lsof -i :4321

# Или изменить порт в docker-compose.yml
ports:
  - "3000:4321"  # Внешний:Внутренний
```

### Проблемы с правами доступа

```bash
# Если файлы создаются от root
sudo chown -R $USER:$USER .

# Или запустить с правами текущего пользователя
docker-compose run --rm --user $(id -u):$(id -g) dev npm install
```

### Очистка при проблемах

```bash
# Удалить все и начать заново
docker-compose down -v
rm -rf node_modules package-lock.json
docker-compose up dev
```

### Проблемы с hot reload

Если изменения не подхватываются:

1. Проверьте, что используется `dev` сервис (не `web`)
2. Убедитесь, что volumes правильно смонтированы
3. На Windows может потребоваться WSL2

## 🌐 Environment переменные

Создайте `.env` файл (не коммитить в git!):

```env
# Development
NODE_ENV=development

# Production (для будущего использования)
# PUBLIC_SITE_URL=https://cinereo.it
# CLOUDFLARE_API_TOKEN=...
```

Используйте в docker-compose.yml:

```yaml
environment:
  - NODE_ENV=${NODE_ENV:-development}
```

## 📚 Ресурсы

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Reference](https://docs.docker.com/compose/compose-file/)
- [Astro Docker Guide](https://docs.astro.build/en/recipes/docker/)
- [Multi-stage builds](https://docs.docker.com/build/building/multi-stage/)

---

**Автор**: Gregory 'Cinereo' Smirnov
**Дата**: 2025-11-18
