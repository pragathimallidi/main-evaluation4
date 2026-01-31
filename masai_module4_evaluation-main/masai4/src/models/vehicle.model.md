Table: vehicles

Columns:
- id (uuid, primary key)
- name (text)
- registration_number (unique)
- allowed_passengers (int)
- isAvailable (boolean, default true)
- driver_id (uuid, nullable)
- rate_per_km (numeric)
- owner_id (uuid)
- created_at (timestamp)

Relationships:
- owner_id → users.id
- driver_id → users.id
