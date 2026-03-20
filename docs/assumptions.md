Each property belongs to exactly one property agent.

Each tenant belongs to exactly one property and one family.

Multiple tenants can belong to the same family.

Notes and reminders are modeled as one entity with a type field.

Only Property Agent CRUD is implemented because that is the explicit API scope.

All server data is in memory and resets on restart.