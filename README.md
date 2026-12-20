# Task Management REST API

A RESTful backend API built with **Node.js, TypeScript, Express, PostgreSQL and Prisma ORM**.

## Features

- User registration and login
- JWT authentication and refresh token rotation
- Password hashing with bcrypt
- Task CRUD operations
- Pagination, filtering, searching and sorting
- Request validation using Zod
- Centralized error handling
- Swagger API documentation
- Automated testing with Vitest and Supertest

## Tech Stack

- Node.js, TypeScript, Express.js
- PostgreSQL, Prisma ORM
- JWT, bcrypt, Zod
- Swagger, Vitest, Supertest

## Getting Started

```bash
git clone YOUR_REPOSITORY_URL
cd task-management-api
npm install
```

Create a `.env` file:

```env
PORT=5000
NODE_ENV=development
DATABASE_URL="your_postgresql_connection_string"
JWT_ACCESS_SECRET="your_secret_at_least_32_characters"
```

Run migrations and start the server:

```bash
npx prisma migrate dev
npx prisma generate
npm run dev
```

## API Documentation

Once the server is running:

`http://localhost:5000/api-docs`

## Testing

```bash
npm run test
npm run typecheck
npm run build
```