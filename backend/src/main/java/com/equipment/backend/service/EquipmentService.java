package com.equipment.backend.service;

import com.equipment.backend.dto.EquipmentRequest;
import com.equipment.backend.exception.BusinessRuleException;
import com.equipment.backend.exception.ResourceNotFoundException;
import com.equipment.backend.model.Equipment;
import com.equipment.backend.model.EquipmentType;
import com.equipment.backend.repository.EquipmentRepository;
import com.equipment.backend.repository.EquipmentTypeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
public class EquipmentService {

    private final EquipmentRepository equipmentRepository;
    private final EquipmentTypeRepository equipmentTypeRepository;

    public EquipmentService(EquipmentRepository equipmentRepository, EquipmentTypeRepository equipmentTypeRepository) {
        this.equipmentRepository = equipmentRepository;
        this.equipmentTypeRepository = equipmentTypeRepository;
    }

    public List<Equipment> getAllEquipment() {
        return equipmentRepository.findAll();
    }

    public Equipment getEquipmentById(Long id) {
        return equipmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Equipment not found with id: " + id));
    }

    @Transactional
    public Equipment createEquipment(EquipmentRequest request) {
        EquipmentType type = equipmentTypeRepository.findById(request.getTypeId())
                .orElseThrow(() -> new ResourceNotFoundException("Equipment type not found with id: " + request.getTypeId()));

        validateStatusConstraint(request.getStatus(), request.getLastCleanedDate());

        Equipment equipment = new Equipment();
        equipment.setName(request.getName());
        equipment.setType(type);
        equipment.setStatus(request.getStatus());
        equipment.setLastCleanedDate(request.getLastCleanedDate());

        return equipmentRepository.save(equipment);
    }

    @Transactional
    public Equipment updateEquipment(Long id, EquipmentRequest request) {
        Equipment equipment = getEquipmentById(id);

        EquipmentType type = equipmentTypeRepository.findById(request.getTypeId())
                .orElseThrow(() -> new ResourceNotFoundException("Equipment type not found with id: " + request.getTypeId()));

        validateStatusConstraint(request.getStatus(), request.getLastCleanedDate());

        equipment.setName(request.getName());
        equipment.setType(type);
        equipment.setStatus(request.getStatus());
        equipment.setLastCleanedDate(request.getLastCleanedDate());

        return equipmentRepository.save(equipment);
    }

    @Transactional
    public void deleteEquipment(Long id) {
        Equipment equipment = getEquipmentById(id);
        equipmentRepository.delete(equipment);
    }

    private void validateStatusConstraint(Equipment.Status status, LocalDate lastCleanedDate) {
        if (status == Equipment.Status.Active) {
            if (lastCleanedDate == null) {
                throw new BusinessRuleException("Equipment cannot be marked as Active without a Last Cleaned Date.");
            }
            if (lastCleanedDate.isBefore(LocalDate.now().minusDays(30))) {
                throw new BusinessRuleException(
                        "Equipment cannot be marked as Active because the Last Cleaned Date is older than 30 days. " +
                        "Please log a maintenance record first to update the cleaned date.");
            }
        }
    }
}
