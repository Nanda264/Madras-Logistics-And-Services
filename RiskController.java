package com.madraslogistics.dashboard.controller;

import com.madraslogistics.dashboard.model.GlobalRisk;
import com.madraslogistics.dashboard.repository.GlobalRiskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/risks")
public class RiskController {

    @Autowired
    GlobalRiskRepository riskRepository;

    @GetMapping
    public List<GlobalRisk> getAllRisks() {
        return riskRepository.findAll();
    }

    @PostMapping
    @PreAuthorize("hasRole('SUPER_ADMIN') or hasRole('OPERATIONS_MANAGER')")
    public GlobalRisk createRisk(@RequestBody GlobalRisk risk) {
        return riskRepository.save(risk);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('SUPER_ADMIN') or hasRole('OPERATIONS_MANAGER')")
    public ResponseEntity<GlobalRisk> updateRisk(@PathVariable Long id, @RequestBody GlobalRisk riskDetails) {
        return riskRepository.findById(id)
                .map(risk -> {
                    risk.setTitle(riskDetails.getTitle());
                    risk.setRiskLevel(riskDetails.getRiskLevel());
                    risk.setAffectedRegions(riskDetails.getAffectedRegions());
                    risk.setExpectedDelays(riskDetails.getExpectedDelays());
                    risk.setRecommendedActions(riskDetails.getRecommendedActions());
                    risk.setImpactPercentage(riskDetails.getImpactPercentage());
                    return ResponseEntity.ok(riskRepository.save(risk));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    public ResponseEntity<?> deleteRisk(@PathVariable Long id) {
        return riskRepository.findById(id)
                .map(risk -> {
                    riskRepository.delete(risk);
                    return ResponseEntity.ok().build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
