package com.madraslogistics.dashboard.repository;

import com.madraslogistics.dashboard.model.Shipment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface ShipmentRepository extends JpaRepository<Shipment, Long> {
    Optional<Shipment> findByShipmentId(String shipmentId);
    Optional<Shipment> findByOrderNumber(String orderNumber);
}
