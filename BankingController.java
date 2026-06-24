package com.madraslogistics.dashboard.controller;

import com.madraslogistics.dashboard.model.BankingLogistics;
import com.madraslogistics.dashboard.repository.BankingLogisticsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/banking")
public class BankingController {

    @Autowired
    BankingLogisticsRepository bankingRepository;

    @GetMapping
    public List<BankingLogistics> getAllTransactions() {
        return bankingRepository.findAll();
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasRole('SUPER_ADMIN') or hasRole('OPERATIONS_MANAGER')")
    public ResponseEntity<BankingLogistics> updateSecurityStatus(@PathVariable Long id, @RequestParam String status, @RequestParam String riskLevel) {
        return bankingRepository.findById(id)
                .map(txn -> {
                    txn.setSecurityStatus(status);
                    txn.setRiskLevel(riskLevel);
                    txn.setLastUpdated(LocalDateTime.now());
                    return ResponseEntity.ok(bankingRepository.save(txn));
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
