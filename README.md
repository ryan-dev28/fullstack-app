# fullstack-app

Full Stack App for Examination.

A simple user account app where you can register, login, view your profile, edit your name and change your password.

- Frontend: React + Vite + Apollo Client
- Backend: NestJS + GraphQL + MongoDB

## Run with Docker

Make sure Docker is running, then from the root folder:

```bash
docker compose up --build
```

- Frontend: http://localhost:5173
- Backend: http://localhost:3000/graphql

To stop:

```bash
docker compose down
```

## Run without Docker

You need Node.js 22+, Yarn and MongoDB running on `localhost:27017`.

Backend:

```bash
cd backend
cp .env.example .env
yarn install
yarn start:dev
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

Then open http://localhost:5173

## Run tests

Backend:

```bash
cd backend
yarn test
```

Frontend:

```bash
cd frontend
npm test
```
