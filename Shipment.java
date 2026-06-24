package com.madraslogistics.dashboard.model;

import jakarta.persistence.*;

@Entity
@Table(name = "shipments")
public class Shipment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "shipment_id", unique = true, nullable = false)
    private String shipmentId;
    
    @Column(name = "order_number", nullable = false)
    private String orderNumber;
    
    private String route;
    
    @Column(name = "current_location")
    private String currentLocation;
    
    private double latitude;
    private double longitude;
    
    private String eta;
    
    @Column(name = "delivery_status")
    private String deliveryStatus; // IN_TRANSIT, OUT_FOR_DELIVERY, DELIVERED, DELAYED
    
    @Column(name = "delay_risk")
    private String delayRisk; // LOW, MEDIUM, HIGH, CRITICAL

    public Shipment() {}

    public Shipment(String shipmentId, String orderNumber, String route, String currentLocation, double latitude, double longitude, String eta, String deliveryStatus, String delayRisk) {
        this.shipmentId = shipmentId;
        this.orderNumber = orderNumber;
        this.route = route;
        this.currentLocation = currentLocation;
        this.latitude = latitude;
        this.longitude = longitude;
        this.eta = eta;
        this.deliveryStatus = deliveryStatus;
        this.delayRisk = delayRisk;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getShipmentId() { return shipmentId; }
    public void setShipmentId(String shipmentId) { this.shipmentId = shipmentId; }

    public String getOrderNumber() { return orderNumber; }
    public void setOrderNumber(String orderNumber) { this.orderNumber = orderNumber; }

    public String getRoute() { return route; }
    public void setRoute(String route) { this.route = route; }

    public String getCurrentLocation() { return currentLocation; }
    public void setCurrentLocation(String currentLocation) { this.currentLocation = currentLocation; }

    public double getLatitude() { return latitude; }
    public void setLatitude(double latitude) { this.latitude = latitude; }

    public double getLongitude() { return longitude; }
    public void setLongitude(double longitude) { this.longitude = longitude; }

    public String getEta() { return eta; }
    public void setEta(String eta) { this.eta = eta; }

    public String getDeliveryStatus() { return deliveryStatus; }
    public void setDeliveryStatus(String deliveryStatus) { this.deliveryStatus = deliveryStatus; }

    public String getDelayRisk() { return delayRisk; }
    public void setDelayRisk(String delayRisk) { this.delayRisk = delayRisk; }
}
