# Equipment Management System

A full-stack web application to manage equipment and their maintenance lifecycle.

## Tech Stack

- **Frontend**: React + TypeScript + Vite + Tailwind CSS + shadcn/ui (Radix UI)
- **Backend**: Spring Boot 3 + Java 17 + JPA/Hibernate
- **Database**: PostgreSQL

---

## Prerequisites

Make sure you have the following installed:

- **Java 17+** — [Download here](https://adoptium.net)
- **Maven 3.8+** — [Download here](https://maven.apache.org/download.cgi)
- **Node.js 18+** — [Download here](https://nodejs.org)
- **PostgreSQL 14+** — [Download here](https://www.postgresql.org/download/)

Verify installations:
```bash
java -version
mvn -version
node -v
psql --version
```

---

## Database Setup

1. Open PostgreSQL (via psql or pgAdmin)
2. Create the database:
```sql
CREATE DATABASE equipment_db;
```
3. Connect to it and run the schema:
```bash
psql -U postgres -d equipment_db -f db/schema.sql
```
4. (Optional) Load sample data:
```bash
psql -U postgres -d equipment_db -f db/seed.sql
```

> **Default credentials**: username `postgres`, password `postgres`  
> If yours differ, update `backend/src/main/resources/application.properties`

---

## Running the Backend

```bash
cd backend
mvn spring-boot:run
```

The backend starts on **http://localhost:8080**

---

## Running the Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend starts on **http://localhost:5173**

---

## Additional Libraries

### Frontend
| Library | Purpose | Install |
|---|---|---|
| `axios` | HTTP client | included in package.json |
| `@radix-ui/react-dialog` | Dialog/Modal primitives | included in package.json |
| `@radix-ui/react-select` | Select dropdown primitives | included in package.json |
| `@radix-ui/react-label` | Label primitives | included in package.json |
| `class-variance-authority` | Component variant styling | included in package.json |
| `clsx` + `tailwind-merge` | Class name utilities | included in package.json |
| `lucide-react` | Icons | included in package.json |

All frontend dependencies install automatically with `npm install`.

### Backend
| Library | Purpose |
|---|---|
| `spring-boot-starter-web` | REST API |
| `spring-boot-starter-data-jpa` | Database ORM |
| `spring-boot-starter-validation` | Input validation |
| `postgresql` | DB driver |
| `lombok` | Boilerplate reduction |

All backend dependencies download automatically with `mvn spring-boot:run`.

---

## API Endpoints

### Equipment
| Method | URL | Description |
|---|---|---|
| GET | `/api/equipment` | List all equipment |
| POST | `/api/equipment` | Create equipment |
| PUT | `/api/equipment/{id}` | Update equipment |
| DELETE | `/api/equipment/{id}` | Delete equipment |

### Equipment Types
| Method | URL | Description |
|---|---|---|
| GET | `/api/equipment-types` | List all types |

### Maintenance
| Method | URL | Description |
|---|---|---|
| POST | `/api/maintenance` | Log maintenance |
| GET | `/api/equipment/{id}/maintenance` | Get history |

---

## Business Rules

1. **Status Constraint**: Equipment cannot be set to `Active` if `lastCleanedDate` is older than 30 days. The backend enforces this and returns a meaningful error.
2. **Maintenance Auto-Update**: When a maintenance log is created, the equipment's status is automatically set to `Active` and `lastCleanedDate` is updated to the maintenance date.

---

## Assumptions

- Equipment types are seeded via `db/seed.sql` and can be added directly in the database without code changes.
- No authentication is required (out of scope).
- The frontend runs on port 5173 and backend on 8080.
