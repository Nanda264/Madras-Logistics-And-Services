package com.madraslogistics.dashboard.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "orders")
public class Order {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "order_number", unique = true, nullable = false)
    private String orderNumber;
    
    @Column(name = "customer_name", nullable = false)
    private String customerName;
    
    @Column(name = "service_type", nullable = false)
    private String serviceType; // PARCEL, FREIGHT, LAST_MILE
    
    @Column(nullable = false)
    private String origin;
    
    @Column(nullable = false)
    private String destination;
    
    @Column(nullable = false)
    private String status; // PENDING, PROCESSING, IN_TRANSIT, DELIVERED, CANCELLED
    
    @Column(name = "assigned_employee_name")
    private String assignedEmployeeName;
    
    @Column(nullable = false)
    private double revenue;
    
    @Column(nullable = false)
    private double cost;
    
    @Column(name = "creation_date")
    private LocalDateTime creationDate;

    public Order() {}

    public Order(String orderNumber, String customerName, String serviceType, String origin, String destination, String status, String assignedEmployeeName, double revenue, double cost, LocalDateTime creationDate) {
        this.orderNumber = orderNumber;
        this.customerName = customerName;
        this.serviceType = serviceType;
        this.origin = origin;
        this.destination = destination;
        this.status = status;
        this.assignedEmployeeName = assignedEmployeeName;
        this.revenue = revenue;
        this.cost = cost;
        this.creationDate = creationDate;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getOrderNumber() { return orderNumber; }
    public void setOrderNumber(String orderNumber) { this.orderNumber = orderNumber; }

    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }

    public String getServiceType() { return serviceType; }
    public void setServiceType(String serviceType) { this.serviceType = serviceType; }

    public String getOrigin() { return origin; }
    public void setOrigin(String origin) { this.origin = origin; }

    public String getDestination() { return destination; }
    public void setDestination(String destination) { this.destination = destination; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getAssignedEmployeeName() { return assignedEmployeeName; }
    public void setAssignedEmployeeName(String assignedEmployeeName) { this.assignedEmployeeName = assignedEmployeeName; }

    public double getRevenue() { return revenue; }
    public void setRevenue(double revenue) { this.revenue = revenue; }

    public double getCost() { return cost; }
    public void setCost(double cost) { this.cost = cost; }

    public LocalDateTime getCreationDate() { return creationDate; }
    public void setCreationDate(LocalDateTime creationDate) { this.creationDate = creationDate; }
}
