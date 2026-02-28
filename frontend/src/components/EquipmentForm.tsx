import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { api, Equipment, EquipmentType, EquipmentRequest } from '@/lib/api'

interface EquipmentFormProps {
  open: boolean
  onClose: () => void
  onSaved: () => void
  equipment?: Equipment | null
}

const STATUS_OPTIONS = [
  { value: 'Active', label: 'Active' },
  { value: 'Inactive', label: 'Inactive' },
  { value: 'Under_Maintenance', label: 'Under Maintenance' },
]

export function EquipmentForm({ open, onClose, onSaved, equipment }: EquipmentFormProps) {
  const [name, setName] = useState('')
  const [typeId, setTypeId] = useState('')
  const [status, setStatus] = useState<'Active' | 'Inactive' | 'Under_Maintenance'>('Inactive')
  const [lastCleanedDate, setLastCleanedDate] = useState('')
  const [types, setTypes] = useState<EquipmentType[]>([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const isEditing = !!equipment

  useEffect(() => {
    if (open) {
      api.getEquipmentTypes().then(res => setTypes(res.data))
      if (equipment) {
        setName(equipment.name)
        setTypeId(String(equipment.type.id))
        setStatus(equipment.status)
        setLastCleanedDate(equipment.lastCleanedDate || '')
      } else {
        setName('')
        setTypeId('')
        setStatus('Inactive')
        setLastCleanedDate('')
      }
      setError('')
    }
  }, [open, equipment])

  const handleSubmit = async () => {
    if (!name.trim()) { setError('Name is required'); return }
    if (!typeId) { setError('Type is required'); return }
    if (!status) { setError('Status is required'); return }

    setLoading(true)
    setError('')
    const payload: EquipmentRequest = {
      name: name.trim(),
      typeId: Number(typeId),
      status,
      lastCleanedDate: lastCleanedDate || null,
    }

    try {
      if (isEditing && equipment) {
        await api.updateEquipment(equipment.id, payload)
      } else {
        await api.createEquipment(payload)
      }
      onSaved()
      onClose()
    } catch (err: any) {
      const msg = err.response?.data?.error || 'An error occurred'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>{isEditing ? 'Edit Equipment' : 'Add Equipment'}</DialogTitle>
        </DialogHeader>

        <div className="grid gap-4 py-2">
          {error && (
            <div className="rounded-md bg-red-50 border border-red-200 p-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <div className="grid gap-1.5">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Enter equipment name"
            />
          </div>

          <div className="grid gap-1.5">
            <Label>Type</Label>
            <Select value={typeId} onValueChange={setTypeId}>
              <SelectTrigger>
                <SelectValue placeholder="Select equipment type" />
              </SelectTrigger>
              <SelectContent>
                {types.map(t => (
                  <SelectItem key={t.id} value={String(t.id)}>{t.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-1.5">
            <Label>Status</Label>
            <Select value={status} onValueChange={val => setStatus(val as typeof status)}>
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                {STATUS_OPTIONS.map(opt => (
                  <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="lastCleaned">Last Cleaned Date</Label>
            <Input
              id="lastCleaned"
              type="date"
              value={lastCleanedDate}
              onChange={e => setLastCleanedDate(e.target.value)}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={loading}>Cancel</Button>
          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? 'Saving...' : isEditing ? 'Update' : 'Add Equipment'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
