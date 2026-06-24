package com.madraslogistics.dashboard.controller;

import com.madraslogistics.dashboard.model.Customer;
import com.madraslogistics.dashboard.model.CustomerInteraction;
import com.madraslogistics.dashboard.repository.CustomerInteractionRepository;
import com.madraslogistics.dashboard.repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/crm")
public class CRMController {

    @Autowired
    CustomerRepository customerRepository;

    @Autowired
    CustomerInteractionRepository interactionRepository;

    @GetMapping("/customers")
    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }

    @GetMapping("/interactions")
    public List<CustomerInteraction> getAllInteractions() {
        return interactionRepository.findAll();
    }

    @PostMapping("/interactions")
    public CustomerInteraction createInteraction(@RequestBody CustomerInteraction interaction) {
        interaction.setTimestamp(LocalDateTime.now());
        if (interaction.getStatus() == null) {
            interaction.setStatus("PENDING");
        }
        return interactionRepository.save(interaction);
    }
}
