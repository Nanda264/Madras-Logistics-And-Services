package com.madraslogistics.dashboard.repository;

import com.madraslogistics.dashboard.model.BankingLogistics;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface BankingLogisticsRepository extends JpaRepository<BankingLogistics, Long> {
    Optional<BankingLogistics> findByTransactionId(String transactionId);
}
