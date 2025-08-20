# Test App

This is a NestJS application for managing users, calendars, holidays, and countries. It provides REST APIs documented with Swagger.

---

## Prerequisites

- Node.js v18+  
- npm or yarn  
- Docker (optional, if you want to run the app in a container or run database in docker)  

---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/test_app.git
cd test_app
```
2. Install dependencies:

```bash
npm install
```
# or
```bash
yarn install
```

3. Configure environment variables

I uploaded the .env file as stated in the task description, so there is no need to create a new one.

## Running the App

1. Start database:

```bash
docker-compose up -d
```

2. Start NestJS app:

```bash
npm run start:dev
```

## API Documentation

1. Swagger UI is available at:

```bash
http://localhost:3000/api
```

You can explore and test all endpoints directly from Swagger, including:

- GET /countries
- GET /countries/:code
- POST /users/:userId/calendar/holidays

For testing "POST /users/:userId/calendar/holidays" you need firstly create user in database.
For example:

- id: 1
- name: user

2. Postman

For testing in postman you can use http://localhost:3000 link
