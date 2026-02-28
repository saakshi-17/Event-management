import axios from 'axios'

const API_BASE = 'http://localhost:8080/api'

export interface EquipmentType {
  id: number
  name: string
}

export interface Equipment {
  id: number
  name: string
  type: EquipmentType
  status: 'Active' | 'Inactive' | 'Under_Maintenance'
  lastCleanedDate: string | null
}

export interface MaintenanceLog {
  id: number
  equipment: Equipment
  maintenanceDate: string
  notes: string
  performedBy: string
}

export interface EquipmentRequest {
  name: string
  typeId: number
  status: 'Active' | 'Inactive' | 'Under_Maintenance'
  lastCleanedDate: string | null
}

export interface MaintenanceRequest {
  equipmentId: number
  maintenanceDate: string
  notes: string
  performedBy: string
}

export const api = {
  // Equipment Types
  getEquipmentTypes: () => axios.get<EquipmentType[]>(`${API_BASE}/equipment-types`),

  // Equipment
  getAllEquipment: () => axios.get<Equipment[]>(`${API_BASE}/equipment`),
  createEquipment: (data: EquipmentRequest) => axios.post<Equipment>(`${API_BASE}/equipment`, data),
  updateEquipment: (id: number, data: EquipmentRequest) => axios.put<Equipment>(`${API_BASE}/equipment/${id}`, data),
  deleteEquipment: (id: number) => axios.delete(`${API_BASE}/equipment/${id}`),

  // Maintenance
  createMaintenanceLog: (data: MaintenanceRequest) => axios.post<MaintenanceLog>(`${API_BASE}/maintenance`, data),
  getMaintenanceLogs: (equipmentId: number) => axios.get<MaintenanceLog[]>(`${API_BASE}/equipment/${equipmentId}/maintenance`),
}
