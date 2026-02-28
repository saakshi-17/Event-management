-- Seed equipment types (can be modified anytime without code changes)
INSERT INTO equipment_types (name) VALUES
    ('HVAC'),
    ('Electrical'),
    ('Plumbing'),
    ('Mechanical'),
    ('Safety'),
    ('IT Infrastructure')
ON CONFLICT (name) DO NOTHING;

-- Seed sample equipment
INSERT INTO equipment (name, type_id, status, last_cleaned_date) VALUES
    ('Air Conditioner Unit A1', 1, 'Active', CURRENT_DATE - INTERVAL '5 days'),
    ('Generator B2', 4, 'Inactive', CURRENT_DATE - INTERVAL '60 days'),
    ('Fire Suppression System', 5, 'Under_Maintenance', CURRENT_DATE - INTERVAL '15 days'),
    ('Server Rack C3', 6, 'Active', CURRENT_DATE - INTERVAL '10 days')
ON CONFLICT DO NOTHING;
