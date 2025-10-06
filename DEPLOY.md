# Инструкция по деплою на Vercel

## Способ 1: Через Vercel CLI (Рекомендуется)

### Шаг 1: Установите Vercel CLI
```bash
npm install -g vercel
```

### Шаг 2: Залогиньтесь в Vercel
```bash
vercel login
```

### Шаг 3: Задеплойте проект
```bash
cd /Users/sergejsmirnov/Desktop/bizmania
vercel
```

При первом деплое Vercel задаст несколько вопросов:
- **Set up and deploy "bizmania"?** → Y
- **Which scope do you want to deploy to?** → Выберите ваш аккаунт
- **Link to existing project?** → N
- **What's your project's name?** → bizmania (или свое имя)
- **In which directory is your code located?** → ./
- **Want to modify these settings?** → N

### Шаг 4: Production деплой
После тестового деплоя, сделайте production деплой:
```bash
vercel --prod
```

## Способ 2: Через Git и Vercel Dashboard

### Шаг 1: Инициализируйте Git репозиторий
```bash
cd /Users/sergejsmirnov/Desktop/bizmania
git init
git add .
git commit -m "Initial commit: BizMania modern UI"
```

### Шаг 2: Создайте репозиторий на GitHub
1. Зайдите на https://github.com/new
2. Создайте новый репозиторий
3. Не инициализируйте README, .gitignore или license

### Шаг 3: Запушьте код на GitHub
```bash
git remote add origin https://github.com/ваш-username/bizmania.git
git branch -M main
git push -u origin main
```

### Шаг 4: Подключите к Vercel
1. Зайдите на https://vercel.com
2. Нажмите **"Add New Project"**
3. Импортируйте ваш GitHub репозиторий
4. Vercel автоматически определит Next.js проект
5. Нажмите **"Deploy"**

## Переменные окружения

Для этого проекта не требуются переменные окружения, так как используются mock-данные.

## После деплоя

После успешного деплоя вы получите:
- **Production URL**: https://bizmania-ваш-username.vercel.app
- **Preview URLs**: Для каждого коммита в ветки не-main

## Проверка работоспособности

Откройте ваш сайт и проверьте все страницы:
- `/factory` - Обзор завода
- `/factory/goods` - Производство
- `/factory/supply` - Снабжение
- `/factory/sale` - Сбыт
- `/factory/divisions` - Подразделения
- `/factory/reports` - Отчеты

## Обновление проекта

Для обновления задеплоенного проекта:

### Через Vercel CLI:
```bash
vercel --prod
```

### Через Git:
```bash
git add .
git commit -m "Update: описание изменений"
git push
```
Vercel автоматически задеплоит новую версию.

## Полезные команды

```bash
# Локальная разработка
npm run dev

# Сборка проекта
npm run build

# Проверка production сборки локально
npm run build && npm start

# Деплой на Vercel
vercel --prod

# Просмотр логов
vercel logs
```

## Решение проблем

### Проблема: Ошибка сборки
**Решение**: Проверьте, что все зависимости установлены:
```bash
npm install
npm run build
```

### Проблема: Страница не загружается
**Решение**: Проверьте логи в Vercel Dashboard или через CLI:
```bash
vercel logs
```

### Проблема: Стили не загружаются
**Решение**: Очистите кэш сборки в Vercel Dashboard:
Settings → General → Clear Build Cache & Redeploy

## Контакты и поддержка

Если возникли вопросы:
1. Проверьте логи: `vercel logs`
2. Документация Vercel: https://vercel.com/docs
3. Документация Next.js: https://nextjs.org/docs

