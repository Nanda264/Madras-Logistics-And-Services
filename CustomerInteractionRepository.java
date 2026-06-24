package com.madraslogistics.dashboard.repository;

import com.madraslogistics.dashboard.model.CustomerInteraction;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CustomerInteractionRepository extends JpaRepository<CustomerInteraction, Long> {
    List<CustomerInteraction> findByCustomerName(String customerName);
}
