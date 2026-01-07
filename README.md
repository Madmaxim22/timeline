# Timeline

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Webpack](https://img.shields.io/badge/webpack-%238DD6F9.svg?style=for-the-badge&logo=webpack&logoColor=black)
![Jest](https://img.shields.io/badge/-Jest-323330?style=for-the-badge&logo=Jest&logoColor=white)
![Deploy](https://github.com/Madmaxim22/timeline/workflows/Test%20and%20Deploy/badge.svg)
[![GitHub Pages](https://img.shields.io/badge/GitHub-Pages-blue?logo=github)](https://madmaxim22.github.io/timeline/)

## Описание проекта

Timeline - это веб-приложение для создания геолокационного таймлайна, которое позволяет пользователям создавать текстовые, аудио и видео посты с привязкой к географическим координатам. Приложение автоматически определяет местоположение пользователя с помощью API геолокации, а при невозможности получить координаты предоставляет возможность ввести их вручную.

### Функциональность

- Создание текстовых постов с привязкой к местоположению
- Запись и добавление аудио постов
- Запись и добавление видео постов
- Автоматическое определение геолокации пользователя
- Ручной ввод координат при необходимости
- Визуализация постов на таймлайне с отображением геоданных
- Уведомления об ошибках и статусах операций

## Установка

### Предварительные требования

- Node.js (версия 14 или выше)
- npm или yarn

### Установка зависимостей

1. Клонируйте репозиторий:
```bash
git clone https://github.com/Madmaxim22/timeline.git
cd timeline
```

2. Установите зависимости:
```bash
npm install
```

## Использование

### Запуск в режиме разработки

Для запуска приложения в режиме разработки с горячей перезагрузкой:

```bash
npm start
```

Приложение будет доступно по адресу `http://localhost:5000`

### Сборка для продакшена

Для создания оптимизированной сборки:

```bash
npm run build:prod
```

### Запуск тестов

Для запуска тестов:

```bash
npm test
```

Для запуска тестов в режиме отслеживания изменений:

```bash
npm run test:watch
```

Для получения отчета о покрытии тестами:

```bash
npm run test:coverage
```

### Примеры использования

#### Создание текстового поста
1. Введите текст в поле ввода
2. Нажмите кнопку "Добавить пост" или клавишу Enter
3. Приложение автоматически определит ваше местоположение и создаст пост

#### Запись аудио поста
1. Нажмите на иконку микрофона 🎤
2. Начнется запись аудио
3. Используйте таймер для отслеживания продолжительности записи
4. Нажмите галочку ✓ для подтверждения записи или крестик ❌ для отмены

#### Запись видео поста
1. Нажмите на иконку камеры 📷
2. Начнется запись видео с предварительным просмотром
3. Используйте таймер для отслеживания продолжительности записи
4. Нажмите галочку ✓ для подтверждения записи или крестик ❌ для отмены

## API

### Основные классы

#### TimelineApp
Основной класс приложения, управляющий всеми компонентами.

#### PostManager
Класс для управления постами:
- `addTextPost(content, latitude, longitude)` - добавление текстового поста
- `addAudioPost(audioUrl, latitude, longitude)` - добавление аудио поста
- `addVideoPost(videoUrl, latitude, longitude)` - добавление видео поста
- `getAllPosts()` - получение всех постов
- `removePost(id)` - удаление поста по ID

#### GeolocationService
Сервис для работы с геолокацией:
- `getCurrentPosition()` - получение текущих координат пользователя
- `parseCoordinates(coordString)` - парсинг строки координат

#### Post
Модель поста:
- `id` - уникальный идентификатор
- `type` - тип поста (text, audio, video)
- `content` - содержимое поста
- `latitude` - широта
- `longitude` - долгота
- `timestamp` - время создания

## Структура проекта

```
timeline/
├── .github/                 # Конфигурации GitHub
├── src/                     # Исходный код приложения
│   ├── index.html          # Главная HTML страница
│   ├── index.js            # Точка входа в приложение
│   ├── css/
│   │   └── style.css       # Стили приложения
│   ├── js/
│   │   ├── TimelineApp.js  # Основной класс приложения
│   │   ├── PostManager.js  # Управление постами
│   │   ├── PostView.js     # Отображение постов
│   │   ├── GeolocationService.js # Сервис геолокации
│   │   ├── ModalManager.js # Управление модальными окнами
│   │   ├── DOMManager.js   # Управление DOM элементами
│   │   ├── RecordingTimer.js # Таймер записи
│   │   ├── ToastNotificationsManager.js # Уведомления
│   │   ├── __tests__/      # Тесты
│   │   └── media/          # Классы для работы с медиа
│   │       ├── AudioRecorder.js
│   │       ├── VideoRecorder.js
│   │       └── MediaRecorderBase.js
│   └── js/model/
│       ├── Post.js         # Модель поста
│       └── PostStorage.js  # Хранилище постов
├── webpack.dev.js          # Конфигурация Webpack для разработки
├── webpack.prod.js         # Конфигурация Webpack для продакшена
├── babel.config.json       # Конфигурация Babel
├── jest.config.js          # Конфигурация Jest
├── eslint.config.js        # Конфигурация ESLint
├── package.json            # Зависимости и скрипты
└── package-lock.json       # Блокировка версий зависимостей
```

## Зависимости

### Основные зависимости

- `uuid: ^13.0.0` - генерация уникальных идентификаторов

### Зависимости разработки

- `@babel/core: ^7.23.2` - компилятор JavaScript
- `@babel/preset-env: ^7.23.2` - пресет Babel для поддержки современных возможностей JS
- `@eslint/js: ^9.36.0` - линтер JavaScript
- `@stylistic/eslint-plugin: ^5.4.0` - плагин ESLint для стилистических правил
- `@testing-library/jest-dom: ^6.9.1` - расширения для тестирования DOM
- `babel-jest: ^30.2.0` - адаптер для использования Babel с Jest
- `babel-loader: ^9.1.3` - загрузчик Babel для Webpack
- `css-loader: ^6.11.0` - загрузчик CSS для Webpack
- `eslint: ^9.36.0` - линтер кода
- `html-webpack-plugin: ^5.5.3` - плагин для генерации HTML
- `jest: ^30.2.0` - фреймворк для тестирования
- `jest-environment-jsdom: ^30.2.0` - среда выполнения тестов
- `mini-css-extract-plugin: ^2.9.4` - плагин для извлечения CSS
- `style-loader: ^3.3.4` - загрузчик стилей для Webpack
- `webpack: ^5.88.2` - сборщик модулей
- `webpack-cli: ^5.1.4` - интерфейс командной строки для Webpack
- `webpack-dev-server: ^5.2.2` - сервер разработки для Webpack

## Тестирование

Проект использует Jest в качестве фреймворка для тестирования. Тесты расположены в директории `src/js/__tests__/`.

### Запуск тестов

- `npm test` - запуск всех тестов
- `npm run test:watch` - запуск тестов в режиме отслеживания изменений
- `npm run test:coverage` - запуск тестов с отчетом о покрытии

### Тестирование геолокации

В тестах используется JSDOM с поддержкой геолокации для эмуляции работы с геоданными в среде Node.js.

## Лицензия

Этот проект распространяется под лицензией ISC. 