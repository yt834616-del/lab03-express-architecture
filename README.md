# Lab 03 – Express.js Architecture

## Back-End Software Development

**Course:** 66-131217 Back-End Software Development

**Student Name:** YOON NADI OO

**Student ID:** b681103012

---

## 1. Project Overview

This project is developed using Node.js, Express.js, and TypeScript.

The project demonstrates Express.js Middleware, Modular Routing, Static File Serving, and Global Error Handling.

## 2. Technologies Used

- Node.js
- Express.js
- TypeScript
- tsx
- Thunder Client
- Git and GitHub

## 3. Installation

Install the project dependencies:

```bash
npm install
```

## 4. Run the Project

Start the development server:

```bash
npm run dev
```

Build the project:

```bash
npm run build
```

Start the compiled server:

```bash
npm start
```

Server URL:

`http://localhost:3000`

## 5. Project Structure

```text
lab03-express-architecture/
├── public/
│   ├── index.html
│   └── styles.css
├── src/
│   ├── middlewares/
│   │   ├── logger.middleware.ts
│   │   ├── validator.middleware.ts
│   │   └── error.middleware.ts
│   ├── routes/
│   │   ├── system.routes.ts
│   │   └── items.routes.ts
│   ├── types/
│   │   └── item.types.ts
│   └── index.ts
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## 6. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/system/health` | Check server status |
| GET | `/api/v1/system/error-test` | Test global error handler |
| GET | `/api/v1/items` | Get all items |
| GET | `/api/v1/items/:id` | Get item by ID |
| POST | `/api/v1/items` | Create a new item |
| DELETE | `/api/v1/items/:id` | Delete an item |

## 7. Middleware

- **Request Logger:** Logs HTTP method, URL, status code, timestamp, and request duration.
- **Header Validator:** Checks the `x-student-id` header.
- **Input Validator:** Validates item name and price.
- **Global Error Handler:** Handles application errors and returns standardized JSON responses.

## 8. Verification Results

The following test cases were performed using a web browser and Thunder Client:

| Test ID | Test Description | Expected Status |
|---|---|---|
| TC-01 | Landing Page | 200 OK |
| TC-02 | Health Check | 200 OK |
| TC-03 | Get All Items | 200 OK |
| TC-04 | Missing Student ID | 401 Unauthorized |
| TC-05 | Invalid Item Data | 400 Bad Request |
| TC-06 | Create New Item | 201 Created |
| TC-07 | Delete Item | 200 OK |

All seven verification test cases passed successfully.

## 9. Verification Screenshots

Insert the screenshots below:

1. Landing Page
2. Health Check
3. Get All Items
4. Missing Student ID
5. Invalid Item Data
6. Create New Item
7. Delete Item
8. Final Verification

## 10. GitHub Repository

**Public GitHub Repository URL:** YOUR GITHUB REPOSITORY URL