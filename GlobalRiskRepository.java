package com.madraslogistics.dashboard.repository;

import com.madraslogistics.dashboard.model.GlobalRisk;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface GlobalRiskRepository extends JpaRepository<GlobalRisk, Long> {
    List<GlobalRisk> findByRiskLevel(String riskLevel);
}
