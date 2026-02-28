import React, { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { EquipmentForm } from '@/components/EquipmentForm'
import { MaintenanceForm } from '@/components/MaintenanceForm'
import { MaintenanceHistory } from '@/components/MaintenanceHistory'
import { DeleteConfirm } from '@/components/DeleteConfirm'
import { api, Equipment } from '@/lib/api'
import { Plus, Pencil, Trash2, Wrench, History } from 'lucide-react'

function getStatusVariant(status: string) {
  if (status === 'Active') return 'active'
  if (status === 'Inactive') return 'inactive'
  return 'maintenance'
}

function getStatusLabel(status: string) {
  if (status === 'Under_Maintenance') return 'Under Maintenance'
  return status
}

export default function App() {
  const [equipment, setEquipment] = useState<Equipment[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Modal state
  const [showForm, setShowForm] = useState(false)
  const [editEquipment, setEditEquipment] = useState<Equipment | null>(null)
  const [showMaintenance, setShowMaintenance] = useState(false)
  const [maintenanceEquipment, setMaintenanceEquipment] = useState<Equipment | null>(null)
  const [showHistory, setShowHistory] = useState(false)
  const [historyEquipment, setHistoryEquipment] = useState<Equipment | null>(null)
  const [showDelete, setShowDelete] = useState(false)
  const [deleteEquipment, setDeleteEquipment] = useState<Equipment | null>(null)

  // Filter state
  const [statusFilter, setStatusFilter] = useState<string>('All')

  const fetchEquipment = async () => {
    try {
      const res = await api.getAllEquipment()
      setEquipment(res.data)
      setError('')
    } catch {
      setError('Failed to load equipment. Make sure the backend is running.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchEquipment()
  }, [])

  const handleAdd = () => {
    setEditEquipment(null)
    setShowForm(true)
  }

  const handleEdit = (eq: Equipment) => {
    setEditEquipment(eq)
    setShowForm(true)
  }

  const handleLogMaintenance = (eq: Equipment) => {
    setMaintenanceEquipment(eq)
    setShowMaintenance(true)
  }

  const handleViewHistory = (eq: Equipment) => {
    setHistoryEquipment(eq)
    setShowHistory(true)
  }

  const handleDelete = (eq: Equipment) => {
    setDeleteEquipment(eq)
    setShowDelete(true)
  }

  const filtered = statusFilter === 'All'
    ? equipment
    : equipment.filter(eq => eq.status === statusFilter)

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Equipment Management</h1>
            <p className="text-sm text-gray-500 mt-0.5">Track and manage your equipment lifecycle</p>
          </div>
          <Button onClick={handleAdd}>
            <Plus className="h-4 w-4 mr-2" />
            Add Equipment
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {error && (
          <div className="mb-4 rounded-md bg-red-50 border border-red-200 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Filter bar */}
        <div className="mb-4 flex items-center gap-2">
          <span className="text-sm text-gray-600 font-medium">Filter by status:</span>
          {['All', 'Active', 'Inactive', 'Under_Maintenance'].map(s => (
            <Button
              key={s}
              variant={statusFilter === s ? 'default' : 'outline'}
              size="sm"
              onClick={() => setStatusFilter(s)}
            >
              {s === 'Under_Maintenance' ? 'Under Maintenance' : s}
            </Button>
          ))}
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Last Cleaned</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-500">Loading equipment...</td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-500">No equipment found.</td>
                </tr>
              ) : (
                filtered.map(eq => (
                  <tr key={eq.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900">{eq.name}</td>
                    <td className="px-6 py-4 text-gray-600">{eq.type.name}</td>
                    <td className="px-6 py-4">
                      <Badge variant={getStatusVariant(eq.status)}>
                        {getStatusLabel(eq.status)}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {eq.lastCleanedDate || <span className="text-gray-400 italic">Not set</span>}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="sm" onClick={() => handleViewHistory(eq)} title="View History">
                          <History className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleLogMaintenance(eq)} title="Log Maintenance">
                          <Wrench className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleEdit(eq)} title="Edit">
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleDelete(eq)} title="Delete"
                          className="text-red-500 hover:text-red-700 hover:bg-red-50">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <p className="mt-2 text-sm text-gray-400">
          Showing {filtered.length} of {equipment.length} equipment
        </p>
      </main>

      <EquipmentForm
        open={showForm}
        onClose={() => setShowForm(false)}
        onSaved={fetchEquipment}
        equipment={editEquipment}
      />
      <MaintenanceForm
        open={showMaintenance}
        onClose={() => setShowMaintenance(false)}
        onSaved={fetchEquipment}
        equipment={maintenanceEquipment}
      />
      <MaintenanceHistory
        open={showHistory}
        onClose={() => setShowHistory(false)}
        equipment={historyEquipment}
      />
      <DeleteConfirm
        open={showDelete}
        onClose={() => setShowDelete(false)}
        onDeleted={fetchEquipment}
        equipment={deleteEquipment}
      />
    </div>
  )
}
