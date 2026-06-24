package com.madraslogistics.dashboard.controller;

import com.madraslogistics.dashboard.model.*;
import com.madraslogistics.dashboard.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.*;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    @Autowired
    OrderRepository orderRepository;

    @Autowired
    ShipmentRepository shipmentRepository;

    @Autowired
    BankingLogisticsRepository bankingRepository;

    @Autowired
    CustomerRepository customerRepository;

    @Autowired
    EmployeeRepository employeeRepository;

    @Autowired
    GlobalRiskRepository riskRepository;

    @GetMapping("/stats")
    public ResponseEntity<?> getStats() {
        List<Order> orders = orderRepository.findAll();
        List<Shipment> shipments = shipmentRepository.findAll();
        List<BankingLogistics> bankings = bankingRepository.findAll();
        List<Customer> customers = customerRepository.findAll();

        long totalOrders = orders.size();
        long activeShipments = shipments.stream().filter(s -> "IN_TRANSIT".equals(s.getDeliveryStatus())).count();
        long deliveredOrders = orders.stream().filter(o -> "DELIVERED".equals(o.getStatus())).count();
        long pendingDeliveries = orders.stream().filter(o -> "PENDING".equals(o.getStatus()) || "PROCESSING".equals(o.getStatus())).count();
        
        double totalCashDelivered = bankings.stream()
                .filter(b -> "SECURED".equals(b.getSecurityStatus()))
                .mapToDouble(BankingLogistics::getCashAmount)
                .sum();
        long activeCashRoutes = bankings.stream()
                .filter(b -> "EN_ROUTE".equals(b.getSecurityStatus()))
                .count();

        double revenue = orders.stream().mapToDouble(Order::getRevenue).sum();
        double cost = orders.stream().mapToDouble(Order::getCost).sum();
        double profit = revenue - cost;
        double loss = orders.stream().filter(o -> "CANCELLED".equals(o.getStatus())).mapToDouble(Order::getCost).sum(); // Define loss as cancellations cost

        double satisfaction = customers.stream()
                .mapToDouble(Customer::getSatisfactionRating)
                .average()
                .orElse(4.5);

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalOrders", totalOrders);
        stats.put("activeShipments", activeShipments);
        stats.put("deliveredOrders", deliveredOrders);
        stats.put("pendingDeliveries", pendingDeliveries);
        stats.put("totalCashDelivered", totalCashDelivered);
        stats.put("activeCashRoutes", activeCashRoutes);
        stats.put("revenue", revenue);
        stats.put("profit", profit);
        stats.put("loss", loss);
        stats.put("satisfaction", satisfaction);

        return ResponseEntity.ok(stats);
    }

    @GetMapping("/charts/revenue-trend")
    public ResponseEntity<?> getRevenueTrend() {
        // Mock data matching the seeded timeline
        List<Map<String, Object>> trend = new ArrayList<>();
        String[] months = {"Jan", "Feb", "Mar", "Apr", "May", "Jun"};
        double[] rev = {62000, 71000, 83000, 79000, 95000, 105600};
        double[] expenses = {45000, 52000, 58000, 56000, 68000, 74000};

        for (int i = 0; i < months.length; i++) {
            Map<String, Object> point = new HashMap<>();
            point.put("month", months[i]);
            point.put("revenue", rev[i]);
            point.put("expense", expenses[i]);
            point.put("profit", rev[i] - expenses[i]);
            trend.add(point);
        }
        return ResponseEntity.ok(trend);
    }

    @GetMapping("/charts/sector-performance")
    public ResponseEntity<?> getSectorPerformance() {
        List<Map<String, Object>> sectors = new ArrayList<>();
        
        // Sector Logistics
        Map<String, Object> log = new HashMap<>();
        log.put("sector", "Logistics Delivery");
        log.put("revenue", 48000);
        log.put("margin", 28);
        log.put("shipments", 320);

        // Sector Banking
        Map<String, Object> bank = new HashMap<>();
        bank.put("sector", "Banking Logistics");
        bank.put("revenue", 35000);
        bank.put("margin", 35);
        bank.put("shipments", 84);

        // Sector Shipping
        Map<String, Object> ship = new HashMap<>();
        ship.put("sector", "Shipping Logistics");
        ship.put("revenue", 52000);
        ship.put("margin", 22);
        ship.put("shipments", 185);

        sectors.add(log);
        sectors.add(bank);
        sectors.add(ship);

        return ResponseEntity.ok(sectors);
    }

    @GetMapping("/ai-forecast")
    public ResponseEntity<?> getAiForecast() {
        // Return 6 months of historical + 3 months of forecasted data points
        List<Map<String, Object>> forecast = new ArrayList<>();
        String[] periods = {"Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul (FC)", "Aug (FC)", "Sep (FC)"};
        double[] volume = {240, 260, 310, 290, 350, 390, 425, 450, 485};
        double[] revenue = {62.0, 71.0, 83.0, 79.0, 95.0, 105.6, 114.5, 122.0, 131.2}; // In thousands

        for (int i = 0; i < periods.length; i++) {
            Map<String, Object> item = new HashMap<>();
            item.put("period", periods[i]);
            item.put("volume", volume[i]);
            item.put("revenue", revenue[i]);
            item.put("isForecast", i >= 6);
            forecast.add(item);
        }
        return ResponseEntity.ok(forecast);
    }

    @PostMapping("/ai-chat")
    public ResponseEntity<?> askAiAssistant(@RequestBody ChatQuery query) {
        String input = query.getMessage().toLowerCase().trim();
        String response = "";

        if (input.contains("revenue") || input.contains("profit") || input.contains("loss") || input.contains("finance")) {
            double rev = orderRepository.findAll().stream().mapToDouble(Order::getRevenue).sum();
            double cost = orderRepository.findAll().stream().mapToDouble(Order::getCost).sum();
            double prof = rev - cost;
            response = String.format("Based on our Financial Analytics module: Total active logistics revenue stands at **$%s**, with operational expenses of **$%s**, yielding a current gross profit of **$%s**.", 
                    String.format("%,.2f", rev), String.format("%,.2f", cost), String.format("%,.2f", prof));
        } else if (input.contains("order") || input.contains("delivery")) {
            long total = orderRepository.count();
            long delivered = orderRepository.findAll().stream().filter(o -> "DELIVERED".equals(o.getStatus())).count();
            long transit = orderRepository.findAll().stream().filter(o -> "IN_TRANSIT".equals(o.getStatus())).count();
            response = String.format("Madras Logistics currently records **%d total orders** on the ledger. Out of these, **%d** have been successfully delivered, and **%d** are currently in transit.", 
                    total, delivered, transit);
        } else if (input.contains("cash") || input.contains("banking")) {
            double totalCash = bankingRepository.findAll().stream()
                    .filter(b -> "SECURED".equals(b.getSecurityStatus()))
                    .mapToDouble(BankingLogistics::getCashAmount)
                    .sum();
            long active = bankingRepository.findAll().stream()
                    .filter(b -> "EN_ROUTE".equals(b.getSecurityStatus())).count();
            response = String.format("Our Banking Logistics status: A total of **$%s** cash has been securely delivered to destination vaults today. We have **%d active secure cash routes** currently under real-time surveillance.", 
                    String.format("%,.2f", totalCash), active);
        } else if (input.contains("employee") || input.contains("driver") || input.contains("staff")) {
            List<Employee> emps = employeeRepository.findAll();
            Employee best = emps.stream().max(Comparator.comparingDouble(Employee::getPerformanceScore)).orElse(null);
            response = String.format("We have **%d registered personnel** across departments. Our top-performing employee is **%s** with an outstanding score of **%s/5.0** and a delivery efficiency of **%s%%**.", 
                    emps.size(), best != null ? best.getName() : "N/A", best != null ? best.getPerformanceScore() : "0", 
                    best != null ? (int)(best.getDeliveryEfficiency() * 100) : "0");
        } else if (input.contains("risk") || input.contains("crisis") || input.contains("delay")) {
            long criticalRisks = riskRepository.findAll().stream().filter(r -> "CRITICAL".equals(r.getRiskLevel())).count();
            response = String.format("The Global Shipment Crisis Monitor reports **%d Critical Risk alerts**. Notable disruptions include Port Congestion in major canals and Monsoon weather alerts in Southern India. Please see the Crisis Dashboard for recommended re-routings.", 
                    criticalRisks);
        } else if (input.contains("philosophy") || input.contains("brand") || input.contains("tamil")) {
            response = "Our brand philosophy represents our core commitments:\n\n" +
                    "1. **GOD / இறைநம்பிக்கை**: Faith, Integrity and Responsibility / இறைநம்பிக்கை, நேர்மை மற்றும் பொறுப்புணர்வு\n" +
                    "2. **VICTORY / VETRI / வெற்றி**: Success through Dedication and Excellence / அர்ப்பணிப்பும் சிறப்பும் மூலம் வெற்றி\n" +
                    "3. **PRIDE / பெருமை**: Proud Service, Trusted Relationships / பெருமையான சேவை, நம்பகமான உறவுகள்";
        } else {
            response = "Hello! I am your AI Business Intelligence Assistant for **Madras Logistics & Services**.\n\n" +
                    "I can answer questions regarding:\n" +
                    "- **Financial Performance** (revenue, expenses, profits)\n" +
                    "- **Orders & Deliveries** (order status logs, transit counts)\n" +
                    "- **Banking Secure Log** (cash transportation, branch details)\n" +
                    "- **Personnel Analytics** (top employees, efficiency scores)\n" +
                    "- **Global Shipment Risks** (monsoon delays, port congestions)";
        }

        Map<String, String> reply = new HashMap<>();
        reply.put("reply", response);
        return ResponseEntity.ok(reply);
    }

    public static class ChatQuery {
        private String message;
        public String getMessage() { return message; }
        public void setMessage(String message) { this.message = message; }
    }
}
