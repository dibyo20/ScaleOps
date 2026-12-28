# 03 — `backend/src/features/auth/` (Authentication)

In this project, `features/` organizes code **by feature**. Each feature usually has:
- `*.model.js` — Database blueprint
- `*.controller.js` — Request/response logic
- `*.routes.js` — URL endpoints

The `auth/` folder handles **Authentication** — letting users create an account, log in, and view their profile using **JWT (JSON Web Tokens)** and **bcrypt** password hashing.

---

## 1. `user.model.js` — User Database Blueprint

**Simple idea:** Defines what a "User" document looks like in MongoDB.

**Fields in `userSchema`:**
- `name`: `String`, required, trimmed (removes extra spaces).
- `email`: `String`, required, `unique: true`, trimmed, and automatically converted to `lowercase`.
- `password`: `String`, required, trimmed (stores the **hashed** password, never plain text).
- `role`: `String`, can only be `'user'` or `'admin'`, defaults to `'user'`.
- `timestamps: true`: Mongoose automatically adds `createdAt` and `updatedAt` dates.

Exports the Mongoose model as `User`.

---

## 2. `auth.controller.js` — Auth Logic

Contains the helper and controller functions for authentication:

- **`signToken(user)`** *(internal helper)*:
  - Creates a JWT token containing `sub` (user ID), `email`, `name`, and `role`.
  - Signs it with `env.jwtSecret` and sets it to expire in `"7d"` (7 days).

- **`register(req, res, next)`**:
  1. Reads `name`, `email`, and `password` from `req.body`.
  2. Checks that all three exist and `password.length >= 6` (otherwise returns `400`).
  3. Checks if a user with that `email` already exists (returns `409` if duplicate).
  4. Hashes the password with `bcrypt.hash(password, 10)` so the real password is never saved.
  5. Creates the user in MongoDB with `User.create(...)`.
  6. Generates a JWT token with `signToken(user)`, sets the `scaleops_token` HTTP-only cookie, and returns `201 Created` with `{ message, token, user }`.

- **`login(req, res, next)`**:
  1. Checks that `email` and `password` are provided (returns `400` if missing).
  2. Finds the user by `email.toLowerCase()`.
  3. Compares the entered password with the stored hash using `bcrypt.compare(password, user.password)`. If no user or wrong password, returns `401`.
  4. Generates a token with `signToken(user)`, sets the `scaleops_token` HTTP-only cookie, and returns `200 OK` with `{ message, token, user }`.

- **`getProfile(req, res)`**:
  - Returns `200 OK` with `{ user: req.user }`.
  - `req.user` is attached earlier by the `requireAuth` middleware.

- **`logout(req, res)`**:
  - Reads the bearer token from `req.headers.authorization` (returns `400` if missing).
  - Clears the `scaleops_token` cookie and returns `200 OK` with `{ message: "Logout Successfull", token }`.

---

## 3. `auth.routes.js` — Auth URL Endpoints

Maps URLs to controller functions using `express.Router()` and exports `router`:
- `POST /register` -> `register`
- `POST /login` -> `login`
- `GET /me` -> `requireAuth`, then `getProfile` (protected route!)
- `GET /logout` -> `logout`
