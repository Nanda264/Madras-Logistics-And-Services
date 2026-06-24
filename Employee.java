package com.madraslogistics.dashboard.model;

import jakarta.persistence.*;

@Entity
@Table(name = "employees")
public class Employee {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "employee_id", unique = true, nullable = false)
    private String employeeId;
    
    @Column(nullable = false)
    private String name;
    
    @Column(nullable = false)
    private String department;
    
    @Column(nullable = false)
    private String designation;
    
    @Column(nullable = false)
    private String status; // ACTIVE, ON_LEAVE, SUSPENDED
    
    @Column(name = "attendance_rate")
    private double attendanceRate;
    
    @Column(name = "performance_score")
    private double performanceScore;
    
    @Column(name = "delivery_efficiency")
    private double deliveryEfficiency;

    public Employee() {}

    public Employee(String employeeId, String name, String department, String designation, String status, double attendanceRate, double performanceScore, double deliveryEfficiency) {
        this.employeeId = employeeId;
        this.name = name;
        this.department = department;
        this.designation = designation;
        this.status = status;
        this.attendanceRate = attendanceRate;
        this.performanceScore = performanceScore;
        this.deliveryEfficiency = deliveryEfficiency;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getEmployeeId() { return employeeId; }
    public void setEmployeeId(String employeeId) { this.employeeId = employeeId; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }

    public String getDesignation() { return designation; }
    public void setDesignation(String designation) { this.designation = designation; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public double getAttendanceRate() { return attendanceRate; }
    public void setAttendanceRate(double attendanceRate) { this.attendanceRate = attendanceRate; }

    public double getPerformanceScore() { return performanceScore; }
    public void setPerformanceScore(double performanceScore) { this.performanceScore = performanceScore; }

    public double getDeliveryEfficiency() { return deliveryEfficiency; }
    public void setDeliveryEfficiency(double deliveryEfficiency) { this.deliveryEfficiency = deliveryEfficiency; }
}
