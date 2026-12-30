# 📋 Task-Flow-Management

> A backend project built with **Bun**, **TypeScript**, **Express**, **PostgreSQL** and **Drizzle ORM**.

It has a health-style root route and user endpoints for listing, creating, and
looking up users by ID. User data is stored in PostgreSQL through Drizzle ORM.

## 📑 Contents

- [Quick Start](#-quick-start)
- [Environment Variables](#-environment-variables)
- [Commands](#-commands)
- [Project Structure](#-project-structure)
- [API Routes](#-api-routes)
- [Database](#-database)
- [Tech Stack and Packages](#-tech-stack-and-packages)
- [Troubleshooting](#-troubleshooting)
- [Known Issues](#-known-issues)
- [Roadmap](#-roadmap)

---

## 🚀 Quick Start

**You need:** [Bun](https://bun.sh) and PostgreSQL (running).

```bash
# 1. Install packages
bun install

# 2. Create the .env file (see below) and an empty PostgreSQL database

# 3. Set up the database
bun run db:generate
bun run db:migrate

# 4. Start the server
bun run dev
```

Open `http://localhost:<PORT>/` in your browser.

---

## 🔐 Environment Variables

Create a `.env` file in the project root:

```env
PORT=5000
DATABASE_URL=postgresql://postgres:password@localhost:5432/task_flow_management
```

| Name           | Use                          |
| -------------- | ---------------------------- |
| `PORT`         | Express server port          |
| `DATABASE_URL` | PostgreSQL connection string |

> ⚠️ Never commit `.env` to Git. `.env.example` exists but is empty.

---

## ⚡ Commands

### Development

| Command             | What it does                        |
| ------------------- | ----------------------------------- |
| `bun run dev`       | Start `src/server.ts` in watch mode |
| `bun run typecheck` | Run `bun check` (Biome checks)       |

### Code Quality (Biome)

| Command               | What it does               |
| --------------------- | -------------------------- |
| `bun run check`       | Check lint and format      |
| `bun run check:write` | Check and apply safe fixes |
| `bun run lint`        | Lint only                  |
| `bun run format`      | Format files               |

### Database (Drizzle)

| Command               | What it does                           |
| --------------------- | -------------------------------------- |
| `bun run db:generate` | Create migration files from the schema |
| `bun run db:migrate`  | Apply migrations to the database       |
| `bun run db:studio`   | Open Drizzle Studio                    |

### Packages

| Command             | What it does      |
| ------------------- | ----------------- |
| `bun add <name>`    | Add a package     |
| `bun add -d <name>` | Add a dev package |
| `bun remove <name>` | Remove a package  |

---

## 📁 Project Structure

```text
Task-Flow-Management/
├── src/
│   ├── config/
│   │   └── env.ts              # Reads PORT and DATABASE_URL
│   ├── db/
│   │   ├── schema/
│   │   │   └── users.ts        # Users table
│   │   └── index.ts            # Database connection and check
│   ├── modules/
│   │   └── users/
│   │       ├── users.routes.ts      # User endpoint declarations
│   │       ├── users.controller.ts  # HTTP request/response handling
│   │       ├── users.service.ts     # User operations
│   │       └── users.repository.ts  # Drizzle queries
│   ├── app.ts                  # Express app and middleware
│   └── server.ts               # Starts server and database check
├── drizzle/
│   └── <timestamp_migration_name>/ # Generated SQL migrations and snapshots
├── .env.example                # Empty example file
├── .gitignore
├── biome.json                  # Lint and format settings
├── bun.lock
├── drizzle.config.ts           # Drizzle settings
├── package.json
└── tsconfig.json               # TypeScript settings
```

Each migration folder has `migration.sql` and `snapshot.json`.

---

## 🌐 API Routes

| Method | Path             | Behavior                                      |
| ------ | ---------------- | --------------------------------------------- |
| `GET`  | `/`              | Project status response                       |
| `GET`  | `/api/users`     | Return all users                              |
| `POST` | `/api/users`     | Create a user                                 |
| `GET`  | `/api/users/:id` | Return one user, or `404` if the ID is absent |

### List users

```http
GET /api/users
```

Returns `200` with a `data` array:

```json
{
	"success": true,
	"message": "User retrieved successfully",
	"data": []
}
```

### Create a user

```http
POST /api/users
Content-Type: application/json
```

```json
{
	"name": "Sam User",
	"email": "sam@example.com",
	"age": 25,
	"phone": "555-0100"
}
```

`phone` is optional. A successful request returns `201` and the created record
under `data`.

### Get a user by ID

```http
GET /api/users/1
```

A matching ID returns `200` with one user object under `data`. If no user
matches, the API returns `404` with `"User not found"`.

**`GET /` response (200):**

```json
{
	"success": true,
	"message": "Task-Flow-Management Project Working",
	"author": "Emon Hossain Hira"
}
```

CORS allows only `http://localhost:3000`. All user endpoints require the
PostgreSQL database to be available.

---

## 🗄️ Database

| Setting    | Value             |
| ---------- | ----------------- |
| Dialect    | PostgreSQL        |
| Schema     | `./src/db/schema` |
| Migrations | `./drizzle`       |

### `users` table

| Column  | Type         | Rules                       |
| ------- | ------------ | --------------------------- |
| `id`    | integer      | Primary key, auto generated |
| `name`  | varchar(255) | Required                    |
| `email` | varchar(255) | Required, unique            |
| `age`   | integer      | Required                    |
| `phone` | varchar(20)  | Optional, unique             |

The users repository also contains update and delete database operations, but
there are currently no HTTP routes for updating or deleting users.

**After changing the schema:**

```bash
bun run db:generate   # create migration
bun run db:migrate    # apply it
```

---

## 🧰 Tech Stack and Packages

<details>
<summary><b>Dependencies</b></summary>

| Package         | Use                                       |
| --------------- | ----------------------------------------- |
| `express`       | Web server and routes                     |
| `cors`          | Cross-origin requests                     |
| `cookie-parser` | Read cookies into `req.cookies`           |
| `dotenv`        | Load `.env`                               |
| `pg`            | PostgreSQL client                         |
| `drizzle-orm`   | Database ORM                              |
| `bcrypt`        | Password hashing (not used in routes yet) |
| `jsonwebtoken`  | JWT (not used in routes yet)              |

</details>

<details>
<summary><b>Dev Dependencies</b></summary>

| Package                                                 | Use                                          |
| ------------------------------------------------------- | -------------------------------------------- |
| `typescript`                                            | Type checking (also a peer dependency, `^7`) |
| `@biomejs/biome`                                        | Lint and format                              |
| `drizzle-kit`                                           | Migrations and Studio                        |
| `@types/bun`, `@types/node`                             | Runtime types                                |
| `@types/express`, `@types/cors`, `@types/cookie-parser` | Server types                                 |
| `@types/bcrypt`, `@types/jsonwebtoken`, `@types/pg`     | Library types                                |

</details>

---

## 🛠️ Troubleshooting

| Problem                        | Fix                                                         |
| ------------------------------ | ----------------------------------------------------------- |
| `Database url is missing!!!`   | Set `DATABASE_URL` in `.env`                                |
| PostgreSQL connection failed   | Start PostgreSQL, check database name and password, restart |
| Port missing or invalid        | Set a number in `PORT`                                      |
| Port already in use            | Stop the other process or change `PORT`                     |
| CORS error                     | Send requests from `http://localhost:3000`                  |
| User endpoint returns a database error | Check PostgreSQL is running, `DATABASE_URL` is correct, and migrations have been applied |

---

## 🐞 Known Issues

- `env.ts` converts a missing `DATABASE_URL` to the text `"undefined"`, so its missing-value check may not detect an unset variable.
- The duplicate-email lookup in the user service does not await the repository query, so the intended duplicate-email response is not reliably reached. PostgreSQL still enforces the unique email constraint.
- `bun run typecheck` currently runs `bun check` (Biome), not the TypeScript compiler.

---

## 🗺️ Roadmap

- [x] User create and read endpoints
- [ ] User update and delete endpoints
- [ ] Authentication routes (password hashing and JWT)
- [ ] Task and task-flow routes
- [ ] Tests
- [ ] Docker setup
- [ ] Values in `.env.example`
- [ ] API documentation

---

**Author:** Emon Hossain Hira
