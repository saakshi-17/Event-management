package com.equipment.backend.dto;

import com.equipment.backend.model.Equipment;
import java.time.LocalDate;

public class EquipmentRequest {
    private String name;
    private Long typeId;
    private Equipment.Status status;
    private LocalDate lastCleanedDate;

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public Long getTypeId() { return typeId; }
    public void setTypeId(Long typeId) { this.typeId = typeId; }
    public Equipment.Status getStatus() { return status; }
    public void setStatus(Equipment.Status status) { this.status = status; }
    public LocalDate getLastCleanedDate() { return lastCleanedDate; }
    public void setLastCleanedDate(LocalDate lastCleanedDate) { this.lastCleanedDate = lastCleanedDate; }
}
