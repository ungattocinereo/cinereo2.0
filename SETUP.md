# Быстрая настройка Cinereo Website

Пошаговая инструкция по запуску проекта.

## 🚀 Шаг 1: Установка зависимостей

```bash
npm install
```

## 🧪 Шаг 2: Локальный запуск

```bash
npm run dev
```

Откройте `http://localhost:4321` в браузере.

## ☁️ Шаг 3: Настройка Cloudflare Pages

### 3.1 Получение API токена

1. Откройте [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Перейдите в **Account** → **API Tokens**
3. Нажмите **Create Token**
4. Выберите шаблон **Cloudflare Pages**
5. Скопируйте созданный токен

### 3.2 Получение Account ID

В URL Cloudflare Dashboard найдите ID:
```
https://dash.cloudflare.com/[YOUR_ACCOUNT_ID]/
```

### 3.3 Добавление secrets в GitHub

1. Откройте репозиторий на GitHub
2. **Settings** → **Secrets and variables** → **Actions**
3. **New repository secret**:
   - Name: `CLOUDFLARE_API_TOKEN`
   - Value: токен из шага 3.1
4. **New repository secret**:
   - Name: `CLOUDFLARE_ACCOUNT_ID`
   - Value: ID из шага 3.2

## 📦 Шаг 4: Первый деплой

```bash
git add .
git commit -m "Initial setup"
git push origin main
```

GitHub Actions автоматически запустит сборку и деплой.

## 🌐 Шаг 5: Настройка домена (опционально)

1. В Cloudflare Pages откройте ваш проект
2. **Settings** → **Custom domains**
3. Добавьте домен `cinereo.it`
4. Обновите `site` в `astro.config.mjs`

## 📝 Шаг 6: Настройка Obsidian

Смотрите подробную инструкцию в `OBSIDIAN-INTEGRATION.md`

### Быстрый старт:

1. Создайте vault: `cinereo-content`
2. Создайте структуру:
   ```
   blog/
   posts/
   portfolio/
   templates/
   ```
3. Установите плагины:
   - Templater
   - Obsidian Git

4. Скопируйте шаблоны из `obsidian-templates/`

## ✅ Проверка установки

- [ ] `npm run dev` запускается без ошибок
- [ ] Сайт открывается на localhost:4321
- [ ] GitHub Actions завершился успешно
- [ ] Сайт доступен на Cloudflare Pages

## 🆘 Помощь

Если возникли проблемы:

1. Проверьте Node.js версию: `node --version` (должна быть 18+)
2. Проверьте GitHub Actions logs
3. Убедитесь что secrets добавлены правильно

## 📚 Следующие шаги

1. Прочитайте `README.md` для полной документации
2. Изучите `OBSIDIAN-INTEGRATION.md` для работы с контентом
3. Начните добавлять свой контент в `src/content/`

---

**Готово! 🎉** Ваш сайт настроен и готов к использованию.
