# Compliance Checklist

## UI Compliance

### ✅ No inline styles were used
All styling is done exclusively via Tailwind CSS utility classes. No `style={{}}` props are used anywhere in the codebase.

### ✅ No raw HTML form elements were used
All form controls use Radix UI / shadcn-style components:
- `<Input>` — wraps `<input>` with Tailwind styling, accessed via component only
- `<Select>`, `<SelectTrigger>`, `<SelectContent>`, `<SelectItem>` — from `@radix-ui/react-select`
- `<Button>` — custom component, no raw `<button>` in form contexts
- `<Textarea>` — custom styled wrapper
- `<Label>` — from `@radix-ui/react-label`

### ✅ Add and Edit reuse the same form component
Both Add and Edit functionality use the single `EquipmentForm` component located at `frontend/src/components/EquipmentForm.tsx`. The component detects whether it's in edit or add mode via the presence of an `equipment` prop.

---

## Database Compliance

### ✅ Equipment types are not hardcoded in the database schema
Equipment types are stored in a dedicated `equipment_types` table. They can be added, modified, or removed directly via SQL without any code changes. The backend fetches types dynamically from the database via `GET /api/equipment-types`.

---

## Business Logic Compliance

### ✅ Business rules are enforced in the backend

**Rule 1 — Active Status Constraint:**  
Implemented in `EquipmentService.validateStatusConstraint()`. If a request attempts to set status to `Active` with a `lastCleanedDate` older than 30 days, the backend returns HTTP 400 with a descriptive error message. The frontend displays this error to the user.

**Rule 2 — Maintenance Auto-Update:**  
Implemented in `MaintenanceService.createMaintenanceLog()`. When a maintenance log is saved, the associated equipment's status is automatically set to `Active` and `lastCleanedDate` is updated to the provided maintenance date, all within a single database transaction.
