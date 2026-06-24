package com.madraslogistics.dashboard.controller;

import com.madraslogistics.dashboard.model.Employee;
import com.madraslogistics.dashboard.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

    @Autowired
    EmployeeRepository employeeRepository;

    @GetMapping
    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('SUPER_ADMIN') or hasRole('OPERATIONS_MANAGER')")
    public ResponseEntity<Employee> updateEmployee(@PathVariable Long id, @RequestBody Employee employeeDetails) {
        return employeeRepository.findById(id)
                .map(employee -> {
                    employee.setName(employeeDetails.getName());
                    employee.setDepartment(employeeDetails.getDepartment());
                    employee.setDesignation(employeeDetails.getDesignation());
                    employee.setStatus(employeeDetails.getStatus());
                    employee.setAttendanceRate(employeeDetails.getAttendanceRate());
                    employee.setPerformanceScore(employeeDetails.getPerformanceScore());
                    employee.setDeliveryEfficiency(employeeDetails.getDeliveryEfficiency());
                    return ResponseEntity.ok(employeeRepository.save(employee));
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
