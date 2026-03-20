# Property Agent Management Take-Home

A small full-stack take-home solution for managing **Property Agents**. This project includes:

- a **relational data model** for the broader rental domain
- a **TypeScript REST API** for `Property Agent` CRUD
- a **Vue 3 frontend** for create, update, list, view, and delete flows
- **in-memory storage** as required by the exercise

## Project Scope

This exercise models a rental operations domain where:

- a **Property Agent** manages multiple rental properties
- each **Property** has one or more tenants
- tenants belong to a **Family**
- agents can create **notes/reminders** related to a property, such as maintenance and pest control

For the implementation scope, only **Property Agent CRUD** is exposed through the API and frontend.

## Tech Stack

### Backend
- Node.js
- Express
- TypeScript
- Zod
- In-memory `Map` repository

### Frontend
- Vue 3
- Vite
- TypeScript
- Axios

## Repository Structure

```txt
.
├── backend
│   ├── src
│   │   ├── app.ts
│   │   ├── server.ts
│   │   ├── controllers
│   │   ├── errors
│   │   ├── middleware
│   │   ├── models
│   │   ├── repositories
│   │   ├── routes
│   │   ├── services
│   │   ├── utils
│   │   └── validators
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── services
│   │   ├── types
│   │   ├── views
│   │   ├── App.vue
│   │   ├── main.ts
│   │   └── style.css
├── docs
│   └── data-model.md
└── README.md
```

## Data Model

The full relational model includes these entities:

### `property_agents`
- `id`
- `first_name`
- `last_name`
- `email`
- `mobile_number`
- `created_at`
- `updated_at`

### `properties`
- `id`
- `agent_id`
- `property_name` or `address`
- `created_at`
- `updated_at`

### `families`
- `id`
- `family_name`
- `created_at`
- `updated_at`

### `tenants`
- `id`
- `property_id`
- `family_id`
- `first_name`
- `last_name`
- `email`
- `mobile_number`
- `created_at`
- `updated_at`

### `property_notes`
- `id`
- `agent_id`
- `property_id`
- `type`
- `title`
- `description`
- `due_at`
- `completed_at`
- `created_at`
- `updated_at`

### Relationships
- one `property_agent` → many `properties`
- one `property` → many `tenants`
- one `family` → many `tenants`
- one `property_agent` → many `property_notes`
- one `property` → many `property_notes`

## Assumptions

- each property belongs to exactly one property agent
- each tenant belongs to exactly one property and one family
- multiple tenants can belong to the same family
- notes and reminders are modeled as one entity with a `type` field
- data is stored in memory, so it resets when the backend restarts
- only `Property Agent` CRUD is implemented because that is the explicit coding scope of the exercise

## API Endpoints

Base URL:

```txt
http://localhost:3000/api/property-agents
```

### Create agent
```http
POST /api/property-agents
```

Request body:

```json
{
  "firstName": "Michael",
  "lastName": "Ibea",
  "email": "michael@example.com",
  "mobileNumber": "09123456789"
}
```

### Get all agents
```http
GET /api/property-agents
```

### Get single agent
```http
GET /api/property-agents/:id
```

### Update agent
```http
PUT /api/property-agents/:id
```

Request body:

```json
{
  "firstName": "Michael",
  "lastName": "Joseph",
  "email": "michael@example.com",
  "mobileNumber": "09999999999"
}
```

### Delete agent
```http
DELETE /api/property-agents/:id
```

## Status Codes

- `201 Created` for successful create
- `200 OK` for successful read and update
- `204 No Content` for successful delete
- `400 Bad Request` for validation errors
- `404 Not Found` for unknown resources
- `409 Conflict` for duplicate email

## Validation Rules

### Frontend
The frontend performs basic validation for:
- required first name
- required last name
- valid email format
- mobile number with 7 to 15 digits

### Backend
The backend remains the final source of truth and validates:
- required fields
- valid email format
- duplicate email conflicts
- missing resource cases

## Error Handling

The API uses centralized error handling.

Example validation response:

```json
{
  "message": "Validation failed",
  "errors": {
    "email": [
      "Valid email is required"
    ]
  }
}
```

The frontend maps field-level backend errors into inline form messages and also shows a summary banner when needed.

## Frontend UX Notes

The frontend is designed as a simple dashboard with:

- page header
- create/edit form card
- selected agent details card
- agent list table
- inline validation errors
- success and error alerts
- responsive layout for smaller screens

## How to Run

## 1. Start the backend

```bash
cd backend
npm install
npm run dev
```

The backend runs on:

```txt
http://localhost:3000
```

## 2. Start the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Then open the local Vite URL shown in the terminal.

## curl Examples

### Create
```bash
curl -X POST http://localhost:3000/api/property-agents \
  -H "Content-Type: application/json" \
  -d '{
    "firstName":"Michael",
    "lastName":"Ibea",
    "email":"michael@example.com",
    "mobileNumber":"09123456789"
  }'
```

### List all
```bash
curl http://localhost:3000/api/property-agents
```

### Get one
```bash
curl http://localhost:3000/api/property-agents/<id>
```

### Update
```bash
curl -X PUT http://localhost:3000/api/property-agents/<id> \
  -H "Content-Type: application/json" \
  -d '{
    "firstName":"Michael",
    "lastName":"Joseph",
    "email":"michael@example.com",
    "mobileNumber":"09999999999"
  }'
```

### Delete
```bash
curl -X DELETE http://localhost:3000/api/property-agents/<id>
```

## Stretch Improvement

A practical stretch improvement included in this solution is:

- **standardized validation and centralized error handling**

Why this was chosen:
- it improves API consistency
- it makes debugging easier
- it supports better frontend UX through field-level error rendering
- it is easy to explain during the technical panel

## Design Decisions

### Why in-memory storage?
The exercise explicitly scopes persistence to in-memory storage, so the backend uses a repository backed by a `Map`. This keeps the implementation simple while still allowing a clean separation between storage and business logic.

### Why repository + service + controller?
This keeps responsibilities separated:

- repository = storage access
- service = business logic
- controller = HTTP request/response handling

This makes the code easier to test and easier to extend later.

### Why one form for create and update?
Using a shared form keeps the UI simple and reduces duplication. The component switches between create mode and edit mode based on whether an agent is selected for editing.

## Future Improvements

If this were extended further, the next improvements would be:

- persistent database storage
- automated backend tests
- API documentation with OpenAPI
- search, filtering, and pagination
- CRUD for properties, tenants, and notes
- authentication and authorization

## AI Usage

AI tools were used as a support tool for:
- planning the implementation structure
- reviewing validation and error handling approaches
- speeding up boilerplate decisions

All architecture, logic, validation flow, and final code decisions were reviewed and adjusted manually.

## Submission Notes

This solution intentionally stays within the assessment scope while still reflecting production-minded structure:

- clean separation of concerns
- predictable validation behavior
- clear API contracts
- simple but polished frontend UX
- documentation for setup and design decisions
