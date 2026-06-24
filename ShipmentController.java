package com.madraslogistics.dashboard.controller;

import com.madraslogistics.dashboard.model.Shipment;
import com.madraslogistics.dashboard.repository.ShipmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/shipments")
public class ShipmentController {

    @Autowired
    ShipmentRepository shipmentRepository;

    @GetMapping
    public List<Shipment> getAllShipments() {
        return shipmentRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Shipment> getShipmentById(@PathVariable Long id) {
        return shipmentRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('SUPER_ADMIN') or hasRole('OPERATIONS_MANAGER')")
    public ResponseEntity<Shipment> updateShipment(@PathVariable Long id, @RequestBody Shipment shipmentDetails) {
        return shipmentRepository.findById(id)
                .map(shipment -> {
                    shipment.setCurrentLocation(shipmentDetails.getCurrentLocation());
                    shipment.setLatitude(shipmentDetails.getLatitude());
                    shipment.setLongitude(shipmentDetails.getLongitude());
                    shipment.setEta(shipmentDetails.getEta());
                    shipment.setDeliveryStatus(shipmentDetails.getDeliveryStatus());
                    shipment.setDelayRisk(shipmentDetails.getDelayRisk());
                    return ResponseEntity.ok(shipmentRepository.save(shipment));
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
