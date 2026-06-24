package com.madraslogistics.dashboard.model;

import jakarta.persistence.*;

@Entity
@Table(name = "customers")
public class Customer {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String name;
    
    private String company;
    private String email;
    private String phone;
    
    @Column(name = "retention_rate")
    private double retentionRate;
    
    @Column(name = "satisfaction_rating")
    private double satisfactionRating;
    
    @Column(name = "service_history")
    private String serviceHistory;

    public Customer() {}

    public Customer(String name, String company, String email, String phone, double retentionRate, double satisfactionRating, String serviceHistory) {
        this.name = name;
        this.company = company;
        this.email = email;
        this.phone = phone;
        this.retentionRate = retentionRate;
        this.satisfactionRating = satisfactionRating;
        this.serviceHistory = serviceHistory;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getCompany() { return company; }
    public void setCompany(String company) { this.company = company; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public double getRetentionRate() { return retentionRate; }
    public void setRetentionRate(double retentionRate) { this.retentionRate = retentionRate; }

    public double getSatisfactionRating() { return satisfactionRating; }
    public void setSatisfactionRating(double satisfactionRating) { this.satisfactionRating = satisfactionRating; }

    public String getServiceHistory() { return serviceHistory; }
    public void setServiceHistory(String serviceHistory) { this.serviceHistory = serviceHistory; }
}
