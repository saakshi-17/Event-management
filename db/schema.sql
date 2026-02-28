-- Create database (run this separately if needed)
-- CREATE DATABASE equipment_db;

-- Equipment Types table (dynamic, not hardcoded in code)
CREATE TABLE IF NOT EXISTS equipment_types (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
);

-- Equipment table
CREATE TABLE IF NOT EXISTS equipment (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    type_id BIGINT NOT NULL REFERENCES equipment_types(id),
    status VARCHAR(50) NOT NULL CHECK (status IN ('Active', 'Inactive', 'Under_Maintenance')),
    last_cleaned_date DATE
);

-- Maintenance logs table
CREATE TABLE IF NOT EXISTS maintenance_logs (
    id BIGSERIAL PRIMARY KEY,
    equipment_id BIGINT NOT NULL REFERENCES equipment(id) ON DELETE CASCADE,
    maintenance_date DATE NOT NULL,
    notes TEXT,
    performed_by VARCHAR(255) NOT NULL
);
