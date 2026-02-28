import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { api, Equipment } from '@/lib/api'

interface MaintenanceFormProps {
  open: boolean
  onClose: () => void
  onSaved: () => void
  equipment: Equipment | null
}

export function MaintenanceForm({ open, onClose, onSaved, equipment }: MaintenanceFormProps) {
  const [maintenanceDate, setMaintenanceDate] = useState(new Date().toISOString().split('T')[0])
  const [notes, setNotes] = useState('')
  const [performedBy, setPerformedBy] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    if (!maintenanceDate) { setError('Maintenance date is required'); return }
    if (!performedBy.trim()) { setError('Performed by is required'); return }
    if (!equipment) return

    setLoading(true)
    setError('')
    try {
      await api.createMaintenanceLog({
        equipmentId: equipment.id,
        maintenanceDate,
        notes,
        performedBy: performedBy.trim(),
      })
      setNotes('')
      setPerformedBy('')
      setMaintenanceDate(new Date().toISOString().split('T')[0])
      onSaved()
      onClose()
    } catch (err: any) {
      setError(err.response?.data?.error || 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>Log Maintenance — {equipment?.name}</DialogTitle>
        </DialogHeader>

        <div className="grid gap-4 py-2">
          {error && (
            <div className="rounded-md bg-red-50 border border-red-200 p-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <div className="grid gap-1.5">
            <Label htmlFor="mdate">Maintenance Date</Label>
            <Input
              id="mdate"
              type="date"
              value={maintenanceDate}
              onChange={e => setMaintenanceDate(e.target.value)}
            />
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="performedBy">Performed By</Label>
            <Input
              id="performedBy"
              value={performedBy}
              onChange={e => setPerformedBy(e.target.value)}
              placeholder="Technician name"
            />
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Describe what was done..."
              rows={3}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={loading}>Cancel</Button>
          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? 'Saving...' : 'Log Maintenance'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
