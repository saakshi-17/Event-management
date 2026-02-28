package com.equipment.backend.service;

import com.equipment.backend.dto.MaintenanceRequest;
import com.equipment.backend.exception.ResourceNotFoundException;
import com.equipment.backend.model.Equipment;
import com.equipment.backend.model.MaintenanceLog;
import com.equipment.backend.repository.EquipmentRepository;
import com.equipment.backend.repository.MaintenanceLogRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class MaintenanceService {

    private final MaintenanceLogRepository maintenanceLogRepository;
    private final EquipmentRepository equipmentRepository;

    public MaintenanceService(MaintenanceLogRepository maintenanceLogRepository, EquipmentRepository equipmentRepository) {
        this.maintenanceLogRepository = maintenanceLogRepository;
        this.equipmentRepository = equipmentRepository;
    }

    @Transactional
    public MaintenanceLog createMaintenanceLog(MaintenanceRequest request) {
        Equipment equipment = equipmentRepository.findById(request.getEquipmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Equipment not found with id: " + request.getEquipmentId()));

        // Business rule: update status to Active and lastCleanedDate to maintenanceDate
        equipment.setStatus(Equipment.Status.Active);
        equipment.setLastCleanedDate(request.getMaintenanceDate());
        equipmentRepository.save(equipment);

        MaintenanceLog log = new MaintenanceLog();
        log.setEquipment(equipment);
        log.setMaintenanceDate(request.getMaintenanceDate());
        log.setNotes(request.getNotes());
        log.setPerformedBy(request.getPerformedBy());

        return maintenanceLogRepository.save(log);
    }

    public List<MaintenanceLog> getMaintenanceLogsForEquipment(Long equipmentId) {
        if (!equipmentRepository.existsById(equipmentId)) {
            throw new ResourceNotFoundException("Equipment not found with id: " + equipmentId);
        }
        return maintenanceLogRepository.findByEquipmentIdOrderByMaintenanceDateDesc(equipmentId);
    }
}
