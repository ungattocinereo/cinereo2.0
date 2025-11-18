# Интеграция Obsidian с Cinereo Website

Подробное руководство по интеграции Obsidian vault с вашим Astro сайтом.

## 📋 Обзор

Этот проект использует Obsidian как CMS (Content Management System) для управления контентом блога, статических страниц и портфолио. Markdown файлы из Obsidian напрямую используются Astro Content Collections.

## 🏗️ Настройка Obsidian Vault

### 1. Создание нового Vault

Рекомендуется создать отдельный vault специально для контента сайта:

1. Откройте Obsidian
2. Создайте новый vault: `cinereo-content`
3. Создайте структуру папок:

```
cinereo-content/
├── blog/
│   ├── 2025/
│   └── drafts/
├── posts/
│   ├── services/
│   └── guides/
├── portfolio/
│   ├── web-development/
│   ├── photography/
│   └── design/
├── templates/
└── assets/
    └── images/
```

### 2. Установка плагинов

Рекомендуемые плагины Obsidian:

#### Обязательные:
- **Templater** - для работы с шаблонами
- **Git** - для синхронизации с GitHub

#### Рекомендуемые:
- **Calendar** - визуальное управление постами по датам
- **Tag Wrangler** - управление тегами
- **Dataview** - запросы к контенту
- **Image Toolkit** - работа с изображениями

### 3. Настройка Templater

1. Установите плагин Templater
2. Settings → Templater → Template folder location: `templates`
3. Скопируйте шаблоны из `obsidian-templates/` в вашу папку `templates/`

### 4. Настройка Git плагина

1. Установите плагин Obsidian Git
2. Settings → Obsidian Git:
   - Auto pull: каждые 10 минут
   - Auto commit: каждые 30 минут
   - Auto push: каждый час

## 📝 Workflow для создания контента

### Создание нового блог поста

1. **В Obsidian:**
   - Создайте новый файл в `blog/2025/`
   - Используйте шаблон `blog-post.md` (Ctrl/Cmd + P → Templater)
   - Заполните frontmatter
   - Напишите контент
   - Сохраните файл

2. **Синхронизация:**
   - Git плагин автоматически закоммитит изменения
   - Или вручную: Ctrl/Cmd + P → Obsidian Git: Commit and push

3. **Деплой:**
   - GitHub Actions автоматически запустится
   - Сайт обновится на Cloudflare Pages через ~2-3 минуты

### Создание статической страницы

1. Создайте файл в `posts/`
2. Используйте шаблон `static-post.md`
3. Установите `draft: false` когда готово
4. Синхронизируйте через Git

### Добавление проекта в портфолио

1. Создайте файл в `portfolio/[category]/`
2. Используйте шаблон `portfolio-project.md`
3. Добавьте изображения в `assets/images/`
4. Заполните все поля frontmatter
5. Синхронизируйте через Git

## 🖼️ Работа с изображениями

### Размещение изображений

```
assets/
└── images/
    ├── blog/
    │   └── 2025/
    │       └── post-title/
    │           ├── hero.jpg
    │           └── screenshot.png
    ├── portfolio/
    │   └── project-name/
    │       ├── cover.jpg
    │       └── gallery/
    └── posts/
        └── page-name/
```

### Оптимизация изображений

Перед загрузкой на сайт:
- Максимальная ширина: 1920px
- Формат: JPG для фото, PNG для скриншотов
- Качество: 80-85% для JPG
- Используйте WebP для лучшей производительности

### Ссылки на изображения в Markdown

```markdown
![Alt text](/images/blog/2025/post-title/hero.jpg)
```

В frontmatter:
```yaml
image:
  src: "/images/blog/2025/post-title/hero.jpg"
  alt: "Описание изображения"
  caption: "Подпись (опционально)"
```

## 🏷️ Система тегов и категорий

### Блог категории

- `technical` - технические статьи
- `photography` - фотография
- `design` - дизайн
- `business` - бизнес
- `personal` - личное
- `travel` - путешествия

### Рекомендуемые теги

**Технологии:**
`astro`, `javascript`, `typescript`, `vue`, `react`, `nodejs`

**Дизайн:**
`ui-design`, `ux-design`, `graphic-design`, `branding`, `typography`

**Фотография:**
`photography`, `interior`, `landscape`, `food`, `hotel`

**Локация:**
`amalfi-coast`, `italy`, `travel`

## 🔄 Синхронизация контента

### Автоматическая синхронизация

С плагином Obsidian Git:
1. Изменения автоматически коммитятся каждые 30 минут
2. Автопуш каждый час
3. GitHub Actions деплоит на Cloudflare Pages

### Ручная синхронизация

```bash
# В папке Obsidian vault
git add .
git commit -m "Add new blog post about Astro"
git push origin main
```

### Проверка статуса

В Obsidian:
- Ctrl/Cmd + P → Obsidian Git: View diff
- Ctrl/Cmd + P → Obsidian Git: Source control view

## ✅ Чеклист публикации

Перед публикацией нового контента:

- [ ] Frontmatter заполнен корректно
- [ ] Даты в правильном формате (YYYY-MM-DD)
- [ ] Все обязательные поля присутствуют
- [ ] `draft: false` (если готов к публикации)
- [ ] Изображения оптимизированы
- [ ] Ссылки проверены
- [ ] Орфография и грамматика проверены
- [ ] Теги и категории добавлены
- [ ] Alt-тексты для изображений написаны

## 🐛 Решение проблем

### Контент не появляется на сайте

1. Проверьте `draft: false` в frontmatter
2. Убедитесь что файл в правильной папке
3. Проверьте GitHub Actions - нет ли ошибок
4. Проверьте frontmatter на валидность

### Ошибки в frontmatter

Частые проблемы:
- Неправильный формат даты (должен быть YYYY-MM-DD)
- Отсутствуют обязательные поля (title, description)
- Неправильный синтаксис YAML (отступы, кавычки)

### Изображения не загружаются

1. Проверьте путь к изображению
2. Убедитесь что изображение в папке `public/images/`
3. Путь должен начинаться с `/images/`

## 📚 Полезные ссылки

- [Astro Content Collections](https://docs.astro.build/en/guides/content-collections/)
- [Obsidian Templater](https://silentvoid13.github.io/Templater/)
- [Obsidian Git Plugin](https://github.com/denolehov/obsidian-git)
- [Markdown Guide](https://www.markdownguide.org/)

## 💡 Советы

1. **Используйте шаблоны** - они гарантируют правильную структуру frontmatter
2. **Пишите в черновиках** - используйте `draft: true` пока не готово
3. **Коммитьте часто** - маленькие коммиты легче отследить
4. **Оптимизируйте изображения** - это ускорит сайт
5. **Используйте теги последовательно** - это улучшит навигацию

---

Если у вас возникли вопросы или проблемы, создайте issue в GitHub репозитории.
