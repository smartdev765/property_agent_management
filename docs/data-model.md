# Data Model

This document describes the relational data model for the Property Agent Management take-home exercise.

## Domain Summary

The domain represents a rental operations platform where:

- a **Property Agent** manages multiple rental properties
- each **Property** has one or more tenants
- tenants belong to a **Family**
- an agent can create **notes/reminders** related to a property, such as maintenance and pest control

Although only **Property Agent CRUD** is implemented in the API, the full domain is modeled here to show the broader business structure.

## Entities

## 1. `property_agents`

Represents the property manager or agent responsible for rental properties.

### Columns
- `id` — primary key
- `first_name` — required
- `last_name` — required
- `email` — required, unique
- `mobile_number` — required
- `created_at` — required
- `updated_at` — required

### Constraints
- primary key on `id`
- unique constraint on `email`
- `first_name`, `last_name`, `email`, `mobile_number`, `created_at`, and `updated_at` are not null

---

## 2. `properties`

Represents a rental property managed by an agent.

### Columns
- `id` — primary key
- `agent_id` — foreign key to `property_agents.id`
- `property_name` — optional, depending on naming choice
- `address_line_1` — optional
- `address_line_2` — optional
- `city` — optional
- `state` — optional
- `postal_code` — optional
- `created_at` — required
- `updated_at` — required

### Constraints
- primary key on `id`
- foreign key `agent_id` references `property_agents.id`
- `agent_id`, `created_at`, and `updated_at` are not null

---

## 3. `families`

Represents a tenant family or household grouping.

### Columns
- `id` — primary key
- `family_name` — required
- `created_at` — required
- `updated_at` — required

### Constraints
- primary key on `id`
- `family_name`, `created_at`, and `updated_at` are not null

---

## 4. `tenants`

Represents a tenant who belongs to a family and occupies a property.

### Columns
- `id` — primary key
- `property_id` — foreign key to `properties.id`
- `family_id` — foreign key to `families.id`
- `first_name` — required
- `last_name` — required
- `email` — optional
- `mobile_number` — optional
- `created_at` — required
- `updated_at` — required

### Constraints
- primary key on `id`
- foreign key `property_id` references `properties.id`
- foreign key `family_id` references `families.id`
- `property_id`, `family_id`, `first_name`, `last_name`, `created_at`, and `updated_at` are not null

---

## 5. `property_notes`

Represents operational notes or reminders created by agents for a property.

### Columns
- `id` — primary key
- `agent_id` — foreign key to `property_agents.id`
- `property_id` — foreign key to `properties.id`
- `type` — required, values such as `note` or `reminder`
- `title` — required
- `description` — optional
- `due_at` — optional
- `completed_at` — optional
- `created_at` — required
- `updated_at` — required

### Constraints
- primary key on `id`
- foreign key `agent_id` references `property_agents.id`
- foreign key `property_id` references `properties.id`
- `type`, `title`, `created_at`, and `updated_at` are not null
- `type` should be constrained to an allowed set such as `note` or `reminder`

## Relationships

The data model includes the following main relationships:

- one **property agent** manages many **properties**
- one **property** has many **tenants**
- one **family** has many **tenants**
- one **property agent** creates many **property notes**
- one **property** has many **property notes**

## Cardinality Summary

```txt
property_agents (1) ---- (many) properties
properties      (1) ---- (many) tenants
families        (1) ---- (many) tenants
property_agents (1) ---- (many) property_notes
properties      (1) ---- (many) property_notes
```

## Entity Relationship View

```txt
property_agents
  └──< properties
          └──< tenants >── families

property_agents
  └──< property_notes >── properties
```

## Design Assumptions

The following assumptions were used for the model:

- each property belongs to exactly one property agent
- each tenant belongs to exactly one property and one family
- multiple tenants can belong to the same family
- notes and reminders are modeled in one table with a `type` field
- the exercise only requires CRUD for `property_agents`, so the other entities are modeled but not fully implemented in the API

## Normalization Notes

This model is kept reasonably normalized for the exercise:

- agent data is separated from property data
- family is modeled separately so multiple tenants can share the same family grouping
- property operational notes are separated from property records themselves
- timestamps are included on each entity for auditability and consistency

## Example SQL-Style Definitions

These are illustrative, not required by the in-memory implementation.

```sql
CREATE TABLE property_agents (
  id VARCHAR(50) PRIMARY KEY,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  mobile_number VARCHAR(30) NOT NULL,
  created_at TIMESTAMP NOT NULL,
  updated_at TIMESTAMP NOT NULL
);

CREATE TABLE properties (
  id VARCHAR(50) PRIMARY KEY,
  agent_id VARCHAR(50) NOT NULL,
  property_name VARCHAR(255),
  address_line_1 VARCHAR(255),
  address_line_2 VARCHAR(255),
  city VARCHAR(100),
  state VARCHAR(100),
  postal_code VARCHAR(30),
  created_at TIMESTAMP NOT NULL,
  updated_at TIMESTAMP NOT NULL,
  CONSTRAINT fk_properties_agent
    FOREIGN KEY (agent_id) REFERENCES property_agents(id)
);

CREATE TABLE families (
  id VARCHAR(50) PRIMARY KEY,
  family_name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL,
  updated_at TIMESTAMP NOT NULL
);

CREATE TABLE tenants (
  id VARCHAR(50) PRIMARY KEY,
  property_id VARCHAR(50) NOT NULL,
  family_id VARCHAR(50) NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(255),
  mobile_number VARCHAR(30),
  created_at TIMESTAMP NOT NULL,
  updated_at TIMESTAMP NOT NULL,
  CONSTRAINT fk_tenants_property
    FOREIGN KEY (property_id) REFERENCES properties(id),
  CONSTRAINT fk_tenants_family
    FOREIGN KEY (family_id) REFERENCES families(id)
);

CREATE TABLE property_notes (
  id VARCHAR(50) PRIMARY KEY,
  agent_id VARCHAR(50) NOT NULL,
  property_id VARCHAR(50) NOT NULL,
  type VARCHAR(20) NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  due_at TIMESTAMP,
  completed_at TIMESTAMP,
  created_at TIMESTAMP NOT NULL,
  updated_at TIMESTAMP NOT NULL,
  CONSTRAINT fk_property_notes_agent
    FOREIGN KEY (agent_id) REFERENCES property_agents(id),
  CONSTRAINT fk_property_notes_property
    FOREIGN KEY (property_id) REFERENCES properties(id)
);
```

## Why This Model Fits the Exercise

This data model satisfies the assessment because it captures:

- the primary actor: `property_agents`
- the assets they manage: `properties`
- the occupants of those properties: `tenants`
- household grouping: `families`
- operational follow-up work: `property_notes`

It also leaves room for future extension without making the model unnecessarily complex for the scope of the task.
