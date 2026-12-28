# 04 — `backend/src/features/courses/` (Courses Feature)

This folder implements the **Courses feature** (creating, listing, updating, and deleting courses).

---

## 1. `course.model.js` — Course Blueprint

**Simple idea:** Defines what a Course looks like in MongoDB.

**Fields in `courseSchema`:**
- `title`: `String`, required, trimmed.
- `description`: `String`, required, trimmed.
- `level`: `String`, required, must be one of `"beginner"`, `"intermediate"`, or `"advanced"`.
- `instructor`: `String`, defaults to `"ScaleOps Mentor"`.
- `timestamps: true`: Mongoose automatically adds `createdAt` and `updatedAt` dates.

Exports the Mongoose model as `Course`.

---

## 2. `course.controller.js` — Course Logic

Contains 5 `async` controller functions:
- `listCourses(_req, res, next)` — Get all courses sorted by newest first (`200 OK`).
- `getCourse(req, res)` — Validate ObjectId (`400` if invalid) and get one course by ID (`404` if not found).
- `createCourse(req, res)` — Validate `title` and `description` and create a new course (`201 Created`).
- `updateCourse(req, res)` — Validate ObjectId and update an existing course (`404` if not found).
- `deleteCourse(req, res, next)` — Validate ObjectId and delete a course (`404` if not found).

---

## 3. `course.routes.js` — Course URL Endpoints

Maps URLs to controller functions using `express.Router()` and exports `router`:
- `GET /` -> `listCourses` (public)
- `GET /:id` -> `getCourse` (public)
- `POST /` -> `requireAuth`, `createCourse` (protected)
- `PATCH /:id` -> `requireAuth`, `updateCourse` (protected)
- `DELETE /:id` -> `requireAuth`, `deleteCourse` (protected)
