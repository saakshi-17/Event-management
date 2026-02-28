import React, { useEffect, useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { api, Equipment, MaintenanceLog } from '@/lib/api'

interface MaintenanceHistoryProps {
  open: boolean
  onClose: () => void
  equipment: Equipment | null
}

export function MaintenanceHistory({ open, onClose, equipment }: MaintenanceHistoryProps) {
  const [logs, setLogs] = useState<MaintenanceLog[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (open && equipment) {
      setLoading(true)
      api.getMaintenanceLogs(equipment.id)
        .then(res => setLogs(res.data))
        .finally(() => setLoading(false))
    }
  }, [open, equipment])

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Maintenance History — {equipment?.name}</DialogTitle>
        </DialogHeader>

        <div className="max-h-[400px] overflow-y-auto">
          {loading ? (
            <p className="text-center text-gray-500 py-8">Loading...</p>
          ) : logs.length === 0 ? (
            <p className="text-center text-gray-500 py-8">No maintenance records found.</p>
          ) : (
            <div className="space-y-3">
              {logs.map(log => (
                <div key={log.id} className="rounded-lg border border-gray-200 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900">{log.maintenanceDate}</span>
                    <span className="text-sm text-gray-500">By: {log.performedBy}</span>
                  </div>
                  {log.notes && (
                    <p className="text-sm text-gray-600">{log.notes}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
