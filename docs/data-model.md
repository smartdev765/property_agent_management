property_agents

id

first_name

last_name

email

mobile_number

created_at

updated_at

properties

id

agent_id

property_name or address

created_at

updated_at

families

id

family_name

created_at

updated_at

tenants

id

property_id

family_id

first_name

last_name

email

mobile_number

created_at

updated_at

property_notes

id

agent_id

property_id

type

title

description

due_at

completed_at

created_at

updated_at

Best relationships:

property_agents 1 → many properties

properties 1 → many tenants

families 1 → many tenants

property_agents 1 → many property_notes

properties 1 → many property_notes