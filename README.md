# Cinereo Portfolio Website

Современный портфолио-сайт на Astro с интеграцией Obsidian для управления контентом.

## 🚀 Технологии

- **Astro** - статический генератор сайтов
- **TypeScript** - типизация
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

### Установка зависимостей

```bash
npm install
```

### Запуск dev-сервера

```bash
npm run dev
```

Сайт будет доступен на `http://localhost:4321`

### Сборка для продакшена

```bash
npm run build
```

### Предпросмотр продакшен сборки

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
