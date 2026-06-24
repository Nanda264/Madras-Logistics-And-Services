package com.madraslogistics.dashboard.model;

import jakarta.persistence.*;

@Entity
@Table(name = "global_risks")
public class GlobalRisk {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String title;
    
    @Column(name = "risk_level", nullable = false)
    private String riskLevel; // LOW, MEDIUM, HIGH, CRITICAL
    
    @Column(name = "affected_regions")
    private String affectedRegions;
    
    @Column(name = "expected_delays")
    private String expectedDelays;
    
    @Column(name = "recommended_actions", length = 1000)
    private String recommendedActions;
    
    @Column(name = "impact_percentage", nullable = false)
    private double impactPercentage;

    public GlobalRisk() {}

    public GlobalRisk(String title, String riskLevel, String affectedRegions, String expectedDelays, String recommendedActions, double impactPercentage) {
        this.title = title;
        this.riskLevel = riskLevel;
        this.affectedRegions = affectedRegions;
        this.expectedDelays = expectedDelays;
        this.recommendedActions = recommendedActions;
        this.impactPercentage = impactPercentage;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getRiskLevel() { return riskLevel; }
    public void setRiskLevel(String riskLevel) { this.riskLevel = riskLevel; }

    public String getAffectedRegions() { return affectedRegions; }
    public void setAffectedRegions(String affectedRegions) { this.affectedRegions = affectedRegions; }

    public String getExpectedDelays() { return expectedDelays; }
    public void setExpectedDelays(String expectedDelays) { this.expectedDelays = expectedDelays; }

    public String getRecommendedActions() { return recommendedActions; }
    public void setRecommendedActions(String recommendedActions) { this.recommendedActions = recommendedActions; }

    public double getImpactPercentage() { return impactPercentage; }
    public void setImpactPercentage(double impactPercentage) { this.impactPercentage = impactPercentage; }
}
