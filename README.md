# Game Evaluation

Приложение для оценки игр. Пользователь может дать оценку пройденным играм, добавить описание, скриншоты, технические характеристики и оценить игру по различным критериям.

## 🎮 Функционал

- **Users** — управление пользователями (регистрация, профиль)
- **Auth** — вход/выход (JWT)
- **Game Entries** — записи о пройденных играх (описание, оценки, скриншоты, ссылки)

## 📋 Модель игры

- Имя игры
- Жанр
- Разработчик
- Год выпуска
- Издатель
- DLC
- Технические характеристики
- Оценки: Графика, Сюжет, Геймплей, Саундтрек, Интерфейс, Управление, Оптимизация
- Мнение игрока

## 🚀 Быстрый старт

### Требования

- Docker и Docker Compose
- Node.js 20+ (для локальной разработки)

### Локальная разработка

1. Клонируй репозиторий:
```bash
git clone <repository-url>
cd game-evaluation
```

2. Запусти MongoDB:
```bash
docker compose up -d mongo
```

3. Создай `.env` файл в папке `server/`:
```env
MONGO_URI=mongodb://логин:пароль@localhost:27017/имя_базы?authSource=admin
PORT=3007
```

4. Установи зависимости и запусти сервер:
```bash
cd server
npm install
npm run start:dev
```

5. Открой Swagger документацию:
```
http://localhost:3007/api
```

### Production (Docker)

1. Создай `.env.prod` файл в корне проекта:
```env
MONGO_USERNAME=root
MONGO_PASSWORD=свой пароль!
MONGO_PASSWORD_ENCODED=пароль если есть спецсимволы
MONGO_DATABASE=свое имя базы
PORT=3000
NODE_ENV=production
REACT_APP_API_URL=http://server:3000/api
```

2. Запусти все сервисы:
```bash
docker compose -f docker-compose.prod.yml up -d --build
```

3. Открой приложение:
```
http://localhost
```

## 📁 Структура проекта

```
game-evaluation/
├── client/          # Frontend (React)
├── server/          # Backend (NestJS)
├── docker-compose.yml           # Локальная разработка
├── docker-compose.prod.yml      # Production
└── .env.prod        # Переменные окружения (не коммитить!)
```

## 🛠 Технологии

- **Backend**: NestJS, TypeScript, MongoDB, Mongoose
- **Frontend**: React
- **Database**: MongoDB 8
- **Containerization**: Docker, Docker Compose

## 📝 API Документация

После запуска сервера, Swagger документация доступна по адресу:
```
http://localhost:3007/api
```

## 🔒 Безопасность

⚠️ **Важно**: Не коммитьте файлы с секретами:
- `.env`
- `.env.prod`
- `.env.local`

Используйте `.env.example` как шаблон.

## 📄 Лицензия

MIT
```

### Также создай `.env.example`:

```env:.env.example
# MongoDB
MONGO_USERNAME=root
MONGO_PASSWORD=your_password_here
MONGO_PASSWORD_ENCODED=your_url_encoded_password_here
MONGO_DATABASE=game-evaluation-db

# Server
PORT=3000
NODE_ENV=production

# Client
REACT_APP_API_URL=http://server:3000/api
```

Эти файлы помогут другим разработчикам быстро разобраться в проекте.


Подумать над реализацией - Entity (user.entity.ts)
Представление данных для клиента
Без чувствительных данных (пароль, токены)
Может содержать преобразованные/вычисляемые поля
Используется в Response DTO

Когда использовать Entity
В Response DTO — для ответов API
Для преобразования данных — например, _id → id
Для исключения чувствительных данных — пароли, токены
Для вычисляемых полей — например, fullName = name + lastname