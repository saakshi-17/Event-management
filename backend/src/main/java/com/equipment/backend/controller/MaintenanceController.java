package com.equipment.backend.controller;

import com.equipment.backend.dto.MaintenanceRequest;
import com.equipment.backend.model.MaintenanceLog;
import com.equipment.backend.service.MaintenanceService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class MaintenanceController {

    private final MaintenanceService maintenanceService;

    public MaintenanceController(MaintenanceService maintenanceService) {
        this.maintenanceService = maintenanceService;
    }

    @PostMapping("/maintenance")
    public ResponseEntity<MaintenanceLog> createMaintenanceLog(@RequestBody MaintenanceRequest request) {
        MaintenanceLog log = maintenanceService.createMaintenanceLog(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(log);
    }

    @GetMapping("/equipment/{id}/maintenance")
    public ResponseEntity<List<MaintenanceLog>> getMaintenanceLogs(@PathVariable Long id) {
        return ResponseEntity.ok(maintenanceService.getMaintenanceLogsForEquipment(id));
    }
}
