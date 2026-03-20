# ER Diagram

```mermaid
erDiagram
    PROPERTY_AGENTS ||--o{ PROPERTIES : manages
    PROPERTIES ||--o{ TENANTS : has
    FAMILIES ||--o{ TENANTS : groups
    PROPERTY_AGENTS ||--o{ PROPERTY_NOTES : creates
    PROPERTIES ||--o{ PROPERTY_NOTES : relates_to

    PROPERTY_AGENTS {
        string id PK
        string first_name
        string last_name
        string email
        string mobile_number
        datetime created_at
        datetime updated_at
    }

    PROPERTIES {
        string id PK
        string agent_id FK
        string property_name
        string address_line_1
        datetime created_at
        datetime updated_at
    }

    FAMILIES {
        string id PK
        string family_name
        datetime created_at
        datetime updated_at
    }

    TENANTS {
        string id PK
        string property_id FK
        string family_id FK
        string first_name
        string last_name
        string email
        string mobile_number
        datetime created_at
        datetime updated_at
    }

    PROPERTY_NOTES {
        string id PK
        string agent_id FK
        string property_id FK
        string type
        string title
        string description
        datetime due_at
        datetime completed_at
        datetime created_at
        datetime updated_at
    }