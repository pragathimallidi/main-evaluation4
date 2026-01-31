Table Name: users

Description:
Stores all users of the system. A user can have one of the following roles:
Customer, Owner, or Driver.

Columns:
- id (uuid, primary key)
- name (text, not null)
- email (text, unique, not null)
- role (enum: 'customer', 'owner', 'driver', not null)
- created_at (timestamp, default now)

Constraints:
- email must be unique
- role must be one of: customer, owner, driver

Relationships:
- One Owner → Many Vehicles
- One Driver → Many Vehicles (assigned later)
- One Customer → Many Trips
