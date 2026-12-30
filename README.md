# 📋 Task-Flow-Management

> A backend project built with **Bun**, **TypeScript**, **Express**, **PostgreSQL** and **Drizzle ORM**.

It currently has a basic "project working" route and a `users` database table.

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
| `bun run typecheck` | Run `bun check`                     |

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
│   ├── app.ts                  # Express app and middleware
│   └── server.ts               # Starts server and database check
├── drizzle/
│   ├── 20261229191538_fuzzy_the_hand/     # Creates users table
│   └── 20261229191636_short_warpath/      # Adds unique phone column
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

| Method | Path         | Status                      |
| ------ | ------------ | --------------------------- |
| `GET`  | `/`          | ✅ Working                  |
| `GET`  | `/api/users` | 🚧 Declared, no handler yet |

**`GET /` response (200):**

```json
{
	"success": true,
	"message": "Task-Flow-Management Project Working",
	"author": "Emon Hossain Hira"
}
```

CORS allows only `http://localhost:3000`.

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
| `phone` | varchar(20)  | Unique, default `"null"`    |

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
| `/api/users` gives no response | Add a route handler                                         |

---

## 🐞 Known Issues

- `env.ts` turns a missing `DATABASE_URL` into the text `"undefined"`, so the missing-value check may not work.
- `phone` defaults to the text `"null"`. Because `phone` is unique, a second user without a phone will fail to save.

---

## 🗺️ Roadmap

- [ ] `/api/users` handler
- [ ] User create, read, update and delete
- [ ] Authentication routes (password hashing and JWT)
- [ ] Task and task-flow routes
- [ ] Tests
- [ ] Docker setup
- [ ] Values in `.env.example`
- [ ] API documentation

---

**Author:** Emon Hossain Hira
