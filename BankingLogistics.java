package com.madraslogistics.dashboard.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "banking_logistics")
public class BankingLogistics {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "transaction_id", unique = true, nullable = false)
    private String transactionId;
    
    @Column(name = "branch_details", nullable = false)
    private String branchDetails;
    
    @Column(name = "cash_amount", nullable = false)
    private double cashAmount;
    
    @Column(name = "route_details")
    private String routeDetails;
    
    @Column(name = "security_status")
    private String securityStatus; // SECURED, EN_ROUTE, DEPOSITED, COMPROMISED
    
    @Column(name = "risk_level")
    private String riskLevel; // LOW, MEDIUM, HIGH, CRITICAL
    
    @Column(name = "vehicle_number")
    private String vehicleNumber;
    
    @Column(name = "security_guards")
    private String securityGuards;
    
    @Column(name = "last_updated")
    private LocalDateTime lastUpdated;

    public BankingLogistics() {}

    public BankingLogistics(String transactionId, String branchDetails, double cashAmount, String routeDetails, String securityStatus, String riskLevel, String vehicleNumber, String securityGuards, LocalDateTime lastUpdated) {
        this.transactionId = transactionId;
        this.branchDetails = branchDetails;
        this.cashAmount = cashAmount;
        this.routeDetails = routeDetails;
        this.securityStatus = securityStatus;
        this.riskLevel = riskLevel;
        this.vehicleNumber = vehicleNumber;
        this.securityGuards = securityGuards;
        this.lastUpdated = lastUpdated;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTransactionId() { return transactionId; }
    public void setTransactionId(String transactionId) { this.transactionId = transactionId; }

    public String getBranchDetails() { return branchDetails; }
    public void setBranchDetails(String branchDetails) { this.branchDetails = branchDetails; }

    public double getCashAmount() { return cashAmount; }
    public void setCashAmount(double cashAmount) { this.cashAmount = cashAmount; }

    public String getRouteDetails() { return routeDetails; }
    public void setRouteDetails(String routeDetails) { this.routeDetails = routeDetails; }

    public String getSecurityStatus() { return securityStatus; }
    public void setSecurityStatus(String securityStatus) { this.securityStatus = securityStatus; }

    public String getRiskLevel() { return riskLevel; }
    public void setRiskLevel(String riskLevel) { this.riskLevel = riskLevel; }

    public String getVehicleNumber() { return vehicleNumber; }
    public void setVehicleNumber(String vehicleNumber) { this.vehicleNumber = vehicleNumber; }

    public String getSecurityGuards() { return securityGuards; }
    public void setSecurityGuards(String securityGuards) { this.securityGuards = securityGuards; }

    public LocalDateTime getLastUpdated() { return lastUpdated; }
    public void setLastUpdated(LocalDateTime lastUpdated) { this.lastUpdated = lastUpdated; }
}
