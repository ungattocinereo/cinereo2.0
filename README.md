# Cinereo Portfolio Website

Современный портфолио-сайт на Astro с интеграцией Obsidian для управления контентом.

## 🚀 Технологии

- **Astro** - статический генератор сайтов
- **Tailwind CSS** - утилитарный CSS фреймворк
- **TypeScript** - типизация
- **Docker** - контейнеризация для разработки
- **Cloudflare Pages** - хостинг и деплой
- **GitHub Actions** - автоматизация
- **Obsidian** - управление контентом

## 📁 Структура проекта

```
cinereo2.0/
├── src/
│   ├── content/
│   │   ├── blog/          # Блог посты из Obsidian
│   │   ├── posts/         # Статические страницы
│   │   ├── portfolio/     # Портфолио проекты
│   │   └── config.ts      # Конфигурация коллекций
│   ├── pages/
│   │   ├── index.astro    # Главная страница
│   │   ├── blog/          # Блог страницы
│   │   ├── posts/         # Статические страницы
│   │   └── portfolio/     # Портфолио страницы
│   └── layouts/           # Шаблоны
├── public/
│   └── images/            # Статические изображения
├── obsidian-templates/    # Шаблоны для Obsidian
├── .github/
│   └── workflows/
│       └── deploy.yml     # CI/CD конфигурация
├── astro.config.mjs       # Конфигурация Astro
├── package.json
└── README.md
```

## 📝 Content Collections

### Blog (`src/content/blog/`)
Хронологические статьи с датами публикации, тегами и категориями.

**Frontmatter:**
```yaml
---
title: "Заголовок"
description: "Описание"
publishDate: 2025-11-18
author: "Gregory Smirnov"
tags: ["astro", "web-development"]
categories: ["technical"]
draft: false
featured: false
---
```

### Posts (`src/content/posts/`)
Вечнозелёный контент, статические страницы, документация.

**Frontmatter:**
```yaml
---
title: "Заголовок"
description: "Описание"
layout: "post"
template: "default"
draft: false
showToc: false
---
```

### Portfolio (`src/content/portfolio/`)
Проекты, кейсы, демонстрация работ.

**Frontmatter:**
```yaml
---
title: "Название проекта"
description: "Описание"
year: 2024
status: "completed"
category: "web-development"
technologies: ["Vue.js", "Node.js"]
coverImage:
  src: "/images/project.jpg"
  alt: "Описание"
---
```

## 🔧 Локальная разработка

### Вариант 1: Docker (Рекомендуется)

Docker избавляет от проблем с зависимостями и версиями Node.js.

#### Development режим

```bash
# Запуск dev-сервера с hot reload
docker-compose up dev

# Или в фоновом режиме
docker-compose up -d dev
```

Сайт будет доступен на `http://localhost:4321`

#### Production режим

```bash
# Сборка и запуск production версии
docker-compose up --build web

# Или в фоновом режиме
docker-compose up -d --build web
```

#### Остановка контейнеров

```bash
# Остановить все контейнеры
docker-compose down

# Остановить и удалить volumes
docker-compose down -v
```

#### Выполнение команд в контейнере

```bash
# Установить зависимости
docker-compose run --rm dev npm install

# Запустить сборку
docker-compose run --rm dev npm run build

# Выполнить другие npm команды
docker-compose run --rm dev npm run <command>
```

### Вариант 2: Локальная установка

Требуется Node.js 18+

#### Установка зависимостей

```bash
npm install
```

**Важно**: Если возникают конфликты зависимостей:

```bash
# Очистить кэш и переустановить
rm -rf node_modules package-lock.json
npm install
```

#### Запуск dev-сервера

```bash
npm run dev
```

Сайт будет доступен на `http://localhost:4321`

#### Сборка для продакшена

```bash
npm run build
```

#### Предпросмотр продакшен сборки

```bash
npm run preview
```

## 📦 Деплой на Cloudflare Pages

### Настройка GitHub Secrets

В настройках репозитория добавьте секреты:

1. `CLOUDFLARE_API_TOKEN` - API токен из Cloudflare Dashboard
2. `CLOUDFLARE_ACCOUNT_ID` - ID аккаунта из URL Cloudflare Dashboard

### Автоматический деплой

При пуше в ветку `main` автоматически запускается GitHub Action, который:
1. Устанавливает зависимости
2. Собирает проект
3. Деплоит на Cloudflare Pages

## 📖 Работа с Obsidian

### Структура Obsidian Vault

Рекомендуется создать отдельный vault со структурой:

```
obsidian-vault/
├── blog/
├── posts/
├── portfolio/
└── templates/
```

### Синхронизация контента

1. Создайте контент в Obsidian используя шаблоны из `obsidian-templates/`
2. Скопируйте готовые файлы в соответствующие папки `src/content/`
3. Закоммитьте изменения в Git
4. GitHub Actions автоматически задеплоит изменения

### Использование шаблонов

Шаблоны находятся в папке `obsidian-templates/`:
- `blog-post.md` - для блог постов
- `static-post.md` - для статических страниц
- `portfolio-project.md` - для портфолио проектов

## 🎨 Кастомизация

### Изменение домена

Отредактируйте `site` в `astro.config.mjs`:

```javascript
export default defineConfig({
  site: 'https://your-domain.com',
  // ...
});
```

### Изменение темы синтаксиса

В `astro.config.mjs` измените `shikiConfig.theme`:

```javascript
markdown: {
  shikiConfig: {
    theme: 'dracula', // или 'github-dark', 'monokai', etc.
    wrap: true
  }
}
```

## 📚 Дополнительные ресурсы

- [Astro Documentation](https://docs.astro.build)
- [Cloudflare Pages Docs](https://developers.cloudflare.com/pages/)
- [Obsidian Documentation](https://help.obsidian.md/)

## 📄 Лицензия

© 2025 Gregory 'Cinereo' Smirnov. All rights reserved.
