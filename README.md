# Express TypeScript Template

A production-ready, opinionated starter template for building scalable REST APIs with **Express 5** and **TypeScript**. Built with clean architecture principles, strict type safety, and industry-standard tooling.

## ✨ Features

- **[Express 5](https://expressjs.com/)** — Native `async/await` error handling (no `asyncHandler` needed)
- **[TypeScript](https://www.typescriptlang.org/)** — Strict mode with `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes`
- **[Zod](https://zod.dev/)** — Runtime schema validation with typed outputs
- **[ESM Modules](https://nodejs.org/api/esm.html)** — Modern `import/export` syntax with `NodeNext` resolution
- **[tsx](https://github.com/privatenumber/tsx)** — Fast TypeScript execution for development (replaces `ts-node` + `nodemon`)
- **[Helmet](https://helmetjs.github.io/)** — Secure HTTP headers out of the box
- **[Morgan](https://github.com/expressjs/morgan)** — HTTP request logger
- **[ESLint](https://eslint.org/) + [Prettier](https://prettier.io/)** — Linting and consistent code formatting
- **Clean Architecture** — Controllers, Services, Validators, and Middlewares are fully decoupled

---

## 🚀 Getting Started

### 1. Use this Template

Click the **"Use this template"** button at the top of this repository to create a fresh copy without the git history.

Or clone it manually:

```bash
git clone https://github.com/your-username/express-typescript-template.git my-project
cd my-project
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Configure Environment Variables

```bash
cp .env.example .env
```

Then open `.env` and fill in your values.

### 4. Start Development Server

```bash
pnpm dev
```

The server starts at `http://localhost:3000` with hot-reloading enabled.

---

## 📜 Available Scripts

| Script            | Description                                                |
| :---------------- | :--------------------------------------------------------- |
| `pnpm dev`        | Start development server with hot-reload via `tsx --watch` |
| `pnpm build`      | Compile TypeScript to JavaScript in `dist/`                |
| `pnpm start`      | Start the compiled production server                       |
| `pnpm type-check` | Run TypeScript compiler without emitting files             |
| `pnpm lint`       | Run ESLint across the project                              |
| `pnpm format`     | Format all files with Prettier                             |

---

## 📂 Project Structure

```
src/
├── config/
│   ├── index.ts            # Environment variable validation (Zod)
│   └── db-client.ts        # Database client (e.g. Prisma, Mongoose)
│
├── controllers/            # HTTP layer — parse req, call service, send res
├── services/               # Business logic — framework-agnostic, pure TypeScript
├── routes/                 # Route definitions with middleware and controller bindings
│
├── middlewares/
│   ├── error.middleware.ts # Global error handler
│   ├── auth.middleware.ts  # JWT authentication (commented template)
│   └── validate.middleware.ts # Zod request body validation
│
├── validators/             # Zod schemas and inferred TypeScript types
├── types/                  # Shared TypeScript interfaces (domain models)
│
├── utils/
│   ├── api/
│   │   ├── ApiResponse.ts  # Standardized success/error response class
│   │   └── asyncHandler.ts # (Kept for reference — not needed in Express 5)
│   ├── errors/
│   │   ├── ApiError.ts     # Base custom error class
│   │   └── index.ts        # Semantic HTTP error classes (NotFoundError, etc.)
│   └── logger.ts           # Console logger utility
│
├── data/                   # Static seed/mock data (replace with DB calls)
├── app.ts                  # Express app configuration and middleware setup
└── server.ts               # Entry point — starts the HTTP server
```

---

## 🏗️ Architecture Principles

### Service Layer

Services are **framework-agnostic**. They accept plain TypeScript values, contain all business logic, and return typed data or throw semantic errors. They never touch `req` or `res`.

```typescript
// services/user.service.ts
export const getUserById = async (id: string): Promise<User> => {
  const user = await db.user.findUnique({ where: { id } });
  if (!user) throw new NotFoundError(`User not found`);
  return user;
};
```

### Controller Layer

Controllers are the **HTTP boundary**. They extract data from `req`, call the service, and send a typed response. They never contain business logic.

```typescript
// controllers/user.controller.ts
export const getUserById = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { id } = req.params;
  const user = await userService.getUserById(id);
  ApiResponse.success(res, user);
};
```

### Error Handling

Throw semantic errors anywhere in your code. Express 5 catches them natively and routes them to the centralized `error.middleware.ts`.

```typescript
throw new NotFoundError("User not found"); // 404
throw new ConflictError("Email in use"); // 409
throw new BadRequestError("Invalid input"); // 400
throw new UnauthorizedError(); // 401
```

### Validation

Request bodies are validated at the **route level** using Zod middleware, before the request reaches the controller.

```typescript
router.post("/", validate(CreateUserSchema), userController.createUser);
```

---

## 📦 Core Dependencies

| Package         | Purpose                             |
| :-------------- | :---------------------------------- |
| `express`       | Web framework                       |
| `zod`           | Runtime schema validation           |
| `helmet`        | HTTP security headers               |
| `morgan`        | HTTP request logging                |
| `cors`          | Cross-Origin Resource Sharing       |
| `cookie-parser` | Cookie parsing middleware           |
| `jsonwebtoken`  | JWT token creation and verification |
| `bcrypt`        | Password hashing                    |
| `uuid`          | Unique ID generation                |
| `dotenv`        | Environment variable loading        |

---

## 🔧 Customization

### Adding a New Resource

1. **Define types** in `src/types/your-model.ts`
2. **Create a Zod validator** in `src/validators/your-model.validator.ts`
3. **Add service logic** in `src/services/your-model.service.ts`
4. **Add controller** in `src/controllers/your-model.controller.ts`
5. **Register routes** in `src/routes/your-model.routes.ts`
6. **Mount the router** in `src/app.ts`

### Connecting a Database

Open `src/config/db-client.ts` and add your database client initialization (Prisma, Mongoose, Drizzle, etc.). Then uncomment `DATABASE_URL` in `src/config/index.ts` and `.env.example`.

---

## 📝 License

[ISC](./LICENSE)
