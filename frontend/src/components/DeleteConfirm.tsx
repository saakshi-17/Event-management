import React, { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { api, Equipment } from '@/lib/api'

interface DeleteConfirmProps {
  open: boolean
  onClose: () => void
  onDeleted: () => void
  equipment: Equipment | null
}

export function DeleteConfirm({ open, onClose, onDeleted, equipment }: DeleteConfirmProps) {
  const [loading, setLoading] = useState(false)

  const handleDelete = async () => {
    if (!equipment) return
    setLoading(true)
    try {
      await api.deleteEquipment(equipment.id)
      onDeleted()
      onClose()
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader>
          <DialogTitle>Delete Equipment</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete <strong>{equipment?.name}</strong>? This action cannot be undone
            and will also delete all maintenance history for this equipment.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={loading}>Cancel</Button>
          <Button variant="destructive" onClick={handleDelete} disabled={loading}>
            {loading ? 'Deleting...' : 'Delete'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
