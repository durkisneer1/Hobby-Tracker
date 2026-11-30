# Hobby Tracker

Hobby Tracker is an **AI-assisted learning project**. I’m building it with ChatGPT acting as a tutor, helping structure a curriculum, explain unfamiliar concepts, assign features, review my work, and guide debugging. That involvement extends throughout the learning process, including code examples and solutions when I need help getting unstuck.

I bring experience in C++ and Python and some prior Rust knowledge. This project is where I’m learning Rust web development with Loco and writing JavaScript and TypeScript for the first time. As I progress, I’m taking on more implementation and documentation research independently.

## Purpose

A small project and issue tracker for organizing hobby projects. The goal is to grow a useful application from a minimal running server into a portfolio project with persistence, a usable interface, authentication, authorization, and a deployed demo.

Each session targets a feature that can be built and checked in roughly 30–60 minutes. Framework concepts enter as the application needs them. Early verification uses the browser and HTTP requests, with focused automated tests introduced where they protect meaningful behavior.

## Stack

| Area              | Technology                       |
| ----------------- | -------------------------------- |
| Backend           | Rust, Loco, Axum, Tokio          |
| Persistence       | SQLite, SeaORM, migrations       |
| API serialization | Serde                            |
| Browser interface | HTML and TypeScript              |
| Frontend tooling  | pnpm and the TypeScript compiler |

## Run locally

Install the Rust toolchain, Node.js, and pnpm. Run these commands from the repository root.

```sh
pnpm install
pnpm exec tsc
cargo loco start
```

Open <http://localhost:5150/static/issues.html>.

The development configuration uses SQLite and applies pending migrations when the application starts. Its default database file is `hobby_tracker_development.sqlite`. Environment overrides and server settings live in `config/development.yaml`.

While working on TypeScript, keep the compiler running in another terminal.

```sh
pnpm exec tsc --watch
```

TypeScript sources live in `frontend/` and compile into `assets/static/`. Compile changes before checking their behavior in the browser.

To inspect registered endpoints or refresh entities after a schema change, use the relevant command below.

```sh
cargo loco routes
cargo loco db migrate
cargo loco db entities
```

## Repository layout

| Location                | Purpose                          |
| ----------------------- | -------------------------------- |
| `src/controllers/`      | HTTP handlers and routes         |
| `src/dtos/`             | Request and response types       |
| `src/models/`           | Application model behavior       |
| `src/models/_entities/` | Generated SeaORM entities        |
| `migration/src/`        | Database migrations              |
| `frontend/`             | TypeScript sources               |
| `assets/static/`        | HTML and compiled browser assets |
| `config/`               | Environment configuration        |
| `tests/`                | Automated checks                 |

## 24-session learning roadmap

This is the original six-week, 24-session curriculum. Weeks describe the planned sequence. Progress follows confirmed work, independently of calendar dates.

Sessions 1–9 are complete. The delivered Session 10 covered named-project creation and listing through the API, and its manual checks passed. The original Session 10 scope below also includes project pages and project-specific issue views, which remain pending. Its box stays unchecked until that full outcome is confirmed.

| Done | Week                          | Session | Planned milestone                                             |
| :--: | ----------------------------- | :-----: | ------------------------------------------------------------- |
|  ☑   | 1 — Working application       |    1    | Setup, routes, request lifecycle.                             |
|  ☑   |                               |    2    | Issue model, migration, create/list API.                      |
|  ☑   |                               |    3    | Trim and validate input, useful errors.                       |
|  ☑   |                               |    4    | First webpage displaying issues.                              |
|  ☑   | 2 — Usable issue tracker      |    5    | Browser form to create issues.                                |
|  ☑   |                               |    6    | Issue detail page.                                            |
|  ☑   |                               |    7    | Edit issues and change status.                                |
|  ☑   |                               |    8    | Delete with confirmation, empty and error states.             |
|  ☑   | 3 — Projects and organization |    9    | Project model and issue relationship.                         |
|  ☐   |                               |   10    | Project pages and project-specific issues.                    |
|  ☐   |                               |   11    | Filter by status and search titles.                           |
|  ☐   |                               |   12    | Pagination and a focused usability pass.                      |
|  ☐   | 4 — Accounts and access       |   13    | Understand and use Loco’s authentication.                     |
|  ☐   |                               |   14    | Connect login/logout to the interface.                        |
|  ☐   |                               |   15    | Associate projects with users and enforce ownership.          |
|  ☐   |                               |   16    | Verify access boundaries with a few meaningful tests.         |
|  ☐   | 5 — Portfolio quality         |   17    | Dashboard with useful project/issue summaries.                |
|  ☐   |                               |   18    | One distinctive feature.                                      |
|  ☐   |                               |   19    | Finish that feature and handle failure cases.                 |
|  ☐   |                               |   20    | Refactor repeated code and add targeted regression checks.    |
|  ☐   | 6 — Ship it                   |   21    | Production configuration and deployment.                      |
|  ☐   |                               |   22    | CI and deployment verification.                               |
|  ☐   |                               |   23    | README, screenshots, demo data, and architecture explanation. |
|  ☐   |                               |   24    | Final walkthrough, fixes, and release.                        |

| Week | Deliverable by the end                                         |
| ---- | -------------------------------------------------------------- |
| 1    | Issues saved in SQLite and visible in a browser.               |
| 2    | A complete browser-based CRUD workflow.                        |
| 3    | Multiple projects with issues you can find and organize.       |
| 4    | Separate accounts whose data is protected from other users.    |
| 5    | A coherent application with something beyond basic CRUD.       |
| 6    | A live demo and repository you can confidently show employers. |

## References

- [Loco documentation](https://loco.rs/docs/)
- [SeaORM documentation](https://www.sea-ql.org/SeaORM/)
- [TypeScript handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [MDN web documentation](https://developer.mozilla.org/)
