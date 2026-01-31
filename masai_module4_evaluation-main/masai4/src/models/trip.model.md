Table Name: trips

Description:
Stores trip information created by customers using available vehicles.

Columns:
- id (uuid, primary key)
- customer_id (uuid, not null)
- vehicle_id (uuid, not null)
- start_date (timestamp, not null)
- end_date (timestamp, nullable)
- location (text)
- distance_km (numeric, not null)
- passengers (int, not null)
- tripCost (numeric)
- isCompleted (boolean, default false)
- created_at (timestamp, default now)

Constraints:
- passengers must be <= vehicle.allowed_passengers
- vehicle_id must refer to an available vehicle at trip creation
- customer_id must belong to a user with role = customer

Relationships:
- customer_id → users.id
- vehicle_id → vehicles.id
