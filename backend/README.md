# 💬 Customer Support Backend

RESTful API for managing customers and purchases in a customer support system.

## 🚀 Technologies Used

- Node.js, Express
- TypeScript
- Knex.js (SQL migrations/seeds)
- SQLite3
- Zod (validation)
- Dotenv

## 🗂️ Project Structure

- `src/server.ts` — App entry point
- `src/routes/` — API route definitions
- `src/controllers/` — Request handlers
- `src/database/` — Knex config, migrations, seeds
- `src/middlewares/` — Error handling
- `src/utils/` — App utilities

## 🔑 Environment Variables

Create a `.env` file in the backend root:

```
PORT=3333
```

## 🛠️ Setup & Usage

1. Install dependencies:
   ```bash
   pnpm install
   # or npm install / yarn install
   ```
2. Run migrations and seeds:
   ```bash
   pnpm db:migrate
   pnpm db:seed
   # or use db:reset to reset and reseed
   ```
3. Start the server:
   ```bash
   pnpm start
   ```
   The API will be available at `http://localhost:3333`

## 🗄️ Database Schema

### Table: customers

| Column     | Type   | Constraints      |
| ---------- | ------ | ---------------- |
| id         | uuid   | primary key      |
| firstName  | string | not null         |
| lastName   | string | not null         |
| birthdate  | date   | not null         |
| state      | string | not null         |
| email      | string | not null, unique |
| created_at | ts     | default now      |
| updated_at | ts     | default now      |

### Table: purchases

| Column     | Type    | Constraints       |
| ---------- | ------- | ----------------- |
| id         | uuid    | primary key       |
| customerId | uuid    | fk: customers(id) |
| product    | string  | not null          |
| price      | decimal | not null          |
| date       | date    | not null          |
| status     | string  | not null          |
| created_at | ts      | default now       |
| updated_at | ts      | default now       |

## 📚 API Endpoints

### 👤 Customers

| Method | Endpoint       | Description        |
| ------ | -------------- | ------------------ |
| POST   | /customers     | Create customer    |
| GET    | /customers     | List all customers |
| GET    | /customers/:id | Get customer by id |

#### Example: Create Customer

```json
POST /customers
{
   "firstName": "John",
   "lastName": "Doe",
   "birthdate": "1990-01-01",
   "state": "StateName",
   "email": "john.doe@example.com"
}
```

### 🛒 Purchases

| Method | Endpoint                        | Description                |
| ------ | ------------------------------- | -------------------------- |
| POST   | /purchases                      | Create purchase            |
| GET    | /purchases                      | List all purchases         |
| GET    | /purchases/customer/:customerId | List purchases by customer |

#### Example: Create Purchase

```json
POST /purchases
{
  "customerId": "1fa4e345-4d24-4778-99a4-736c15278c5b",
  "product": "Notebook",
  "price": 35.50,
  "date": "2024-03-10",
  "status": "in transit"
}
```

## ⚠️ Notes

- All endpoints return JSON.
- Error responses follow the pattern: `{ "message": "error description" }`
- The project uses SQLite for local development.
