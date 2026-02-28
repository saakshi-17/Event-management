package com.equipment.backend.controller;

import com.equipment.backend.model.EquipmentType;
import com.equipment.backend.service.EquipmentTypeService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/equipment-types")
public class EquipmentTypeController {

    private final EquipmentTypeService equipmentTypeService;

    public EquipmentTypeController(EquipmentTypeService equipmentTypeService) {
        this.equipmentTypeService = equipmentTypeService;
    }

    @GetMapping
    public ResponseEntity<List<EquipmentType>> getAllTypes() {
        return ResponseEntity.ok(equipmentTypeService.getAllTypes());
    }
}
