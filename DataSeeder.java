package com.madraslogistics.dashboard.service;

import com.madraslogistics.dashboard.model.*;
import com.madraslogistics.dashboard.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.Arrays;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired
    UserRepository userRepository;

    @Autowired
    OrderRepository orderRepository;

    @Autowired
    ShipmentRepository shipmentRepository;

    @Autowired
    BankingLogisticsRepository bankingRepository;

    @Autowired
    CustomerRepository customerRepository;

    @Autowired
    CustomerInteractionRepository interactionRepository;

    @Autowired
    EmployeeRepository employeeRepository;

    @Autowired
    GlobalRiskRepository riskRepository;

    @Autowired
    PasswordEncoder encoder;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0) {
            seedUsers();
            seedOrders();
            seedShipments();
            seedBanking();
            seedCustomersAndInteractions();
            seedEmployees();
            seedRisks();
            System.out.println(">>> Database Seeded Successfully with Enterprise Data! <<<");
        }
    }

    private void seedUsers() {
        userRepository.saveAll(Arrays.asList(
            new User("admin", encoder.encode("admin123"), "admin@madraslogistics.com", "SUPER_ADMIN"),
            new User("manager", encoder.encode("manager123"), "manager@madraslogistics.com", "OPERATIONS_MANAGER"),
            new User("finance", encoder.encode("finance123"), "finance@madraslogistics.com", "FINANCE_MANAGER"),
            new User("executive", encoder.encode("executive123"), "executive@madraslogistics.com", "CUSTOMER_SERVICE"),
            new User("employee", encoder.encode("employee123"), "employee@madraslogistics.com", "EMPLOYEE")
        ));
    }

    private void seedOrders() {
        LocalDateTime now = LocalDateTime.now();
        orderRepository.saveAll(Arrays.asList(
            new Order("ML-1001", "Tata Motors", "FREIGHT", "Chennai Port", "Pune Industrial Area", "DELIVERED", "Karthik Raja", 12500.0, 8500.0, now.minusDays(10)),
            new Order("ML-1002", "Infosys Ltd", "PARCEL", "Bengaluru Tech Park", "Chennai OMR Office", "DELIVERED", "Subramanian P", 1200.0, 450, now.minusDays(8)),
            new Order("ML-1003", "MRF Tyres", "FREIGHT", "Chennai Factory", "Hyderabad Hub", "IN_TRANSIT", "Ganesh Kumar", 9500.0, 6800.0, now.minusDays(2)),
            new Order("ML-1004", "Apollo Hospitals", "LAST_MILE", "Chennai Warehouse", "Apollo Greams Road", "DELIVERED", "Mani Maran", 800.0, 300.0, now.minusDays(1)),
            new Order("ML-1005", "Reliance Retail", "FREIGHT", "Tuticorin Port", "Bengaluru Distribution Center", "IN_TRANSIT", "Arun Prasath", 15400.0, 11000.0, now.minusDays(3)),
            new Order("ML-1006", "Wipro Consumer", "PARCEL", "Coimbatore Hub", "Kochi Terminal", "PROCESSING", "Vijay Kumar", 3400.0, 2100.0, now.minusDays(1)),
            new Order("ML-1007", "Saint-Gobain", "FREIGHT", "Sriperumbudur Factory", "Mumbai Warehouse", "PENDING", "Senthil Nathan", 18200.0, 13400.0, now),
            new Order("ML-1008", "TVS Motors", "FREIGHT", "Hosur Plant", "Chennai Port", "DELIVERED", "Subramanian P", 8900.0, 6000.0, now.minusDays(12)),
            new Order("ML-1009", "Samsung Electronics", "LAST_MILE", "Sriperumbudur Hub", "Chennai Retail Park", "CANCELLED", "Karthik Raja", 2300.0, 500.0, now.minusDays(5)),
            new Order("ML-1010", "ITC Ltd", "PARCEL", "Chennai Warehouse", "Coimbatore Office", "DELIVERED", "Mani Maran", 1500.0, 800.0, now.minusDays(4))
        ));
    }

    private void seedShipments() {
        shipmentRepository.saveAll(Arrays.asList(
            new Shipment("SH-1001", "ML-1001", "Chennai -> Bengaluru -> Pune", "Pune", 18.5204, 73.8567, "0 Hours (Delivered)", "DELIVERED", "LOW"),
            new Shipment("SH-1002", "ML-1002", "Bengaluru -> Chennai", "Chennai", 13.0827, 80.2707, "0 Hours (Delivered)", "DELIVERED", "LOW"),
            new Shipment("SH-1003", "ML-1003", "Chennai -> Nellore -> Hyderabad", "Nellore Bypass", 14.4426, 79.9865, "4 Hours", "IN_TRANSIT", "MEDIUM"),
            new Shipment("SH-1004", "ML-1004", "Chennai Warehouse -> Greams Road", "Greams Road", 13.0601, 80.2520, "0 Hours (Delivered)", "DELIVERED", "LOW"),
            new Shipment("SH-1005", "ML-1005", "Tuticorin -> Madurai -> Salem -> Bengaluru", "Salem Highway", 11.6643, 78.1460, "8 Hours", "IN_TRANSIT", "HIGH"),
            new Shipment("SH-1006", "ML-1006", "Coimbatore -> Palakkad -> Kochi", "Coimbatore Hub", 11.0168, 76.9558, "12 Hours", "PROCESSING", "LOW")
        ));
    }

    private void seedBanking() {
        LocalDateTime now = LocalDateTime.now();
        bankingRepository.saveAll(Arrays.asList(
            new BankingLogistics("TXN-7001", "SBI Main Branch Chennai -> RBI Chennai Office", 1200000.0, "Anna Salai Route", "SECURED", "LOW", "TN-01-AX-4001", "Inspector Rajesh, Guard Vinod", now.minusMinutes(10)),
            new BankingLogistics("TXN-7002", "ICICI T-Nagar Branch -> SBI Nungambakkam", 450000.0, "G.N. Chetty Road Bypass", "EN_ROUTE", "MEDIUM", "TN-02-BY-8004", "Inspector Kumar, Guard Selvan", now.minusMinutes(3)),
            new BankingLogistics("TXN-7003", "HDFC Mount Road -> RBI Chennai Office", 2800000.0, "Mount Road VIP Route", "EN_ROUTE", "HIGH", "TN-01-CZ-3200", "Inspector Sekar, Guards Babu & Das", now.minusMinutes(1)),
            new BankingLogistics("TXN-7004", "Axis Bank Adyar -> SBI Guindy", 750000.0, "Rajiv Gandhi Salai Route", "SECURED", "LOW", "TN-09-DE-5011", "Inspector Siva, Guard Ramu", now.minusHours(2)),
            new BankingLogistics("TXN-7005", "Indian Bank Mylapore -> Reserve Vault", 3500000.0, "Beach Road Route", "COMPROMISED", "CRITICAL", "TN-07-EF-1100", "Inspector Mani, Guards Vel & Vasu", now.minusMinutes(15))
        ));
    }

    private void seedCustomersAndInteractions() {
        customerRepository.saveAll(Arrays.asList(
            new Customer("Tata Motors Logistics", "Tata Motors Group", "logistics.tata@tatamotors.com", "+91-22-66658282", 0.96, 4.8, "Freight delivery, heavy transportation services"),
            new Customer("Infosys Facilities", "Infosys Technologies", "facilities@infosys.com", "+91-80-28520261", 0.94, 4.5, "OMR Office parcels, corporate dispatch services"),
            new Customer("Apollo Purchase", "Apollo Hospitals Enterprise", "purchase@apollohospitals.com", "+91-44-28290200", 0.98, 4.9, "Medical equipment logistics, last-mile express deliveries"),
            new Customer("MRF Corporate Supply", "MRF Tyres Limited", "supply.chain@mrf.co.in", "+91-44-28292777", 0.91, 4.2, "Tyre distribution, bulk cargo logistics"),
            new Customer("Reliance Ops", "Reliance Retail Ltd", "ops@reliance.com", "+91-22-35555000", 0.95, 4.6, "Retail inventory distribution, south India trade hub shipping")
        ));

        LocalDateTime now = LocalDateTime.now();
        interactionRepository.saveAll(Arrays.asList(
            new CustomerInteraction("Tata Motors Logistics", "CALL", "Inquired about freight delay near Pune due to toll plaza congestion.", now.minusHours(4), "RESOLVED"),
            new CustomerInteraction("Infosys Facilities", "EMAIL", "Requesting monthly shipping summary for billing audits.", now.minusDays(1), "PENDING"),
            new CustomerInteraction("Apollo Purchase", "SUPPORT", "Critical priority: Medical supply shipment dispatch verification.", now.minusHours(1), "IN_PROGRESS"),
            new CustomerInteraction("MRF Corporate Supply", "FEEDBACK", "Customer highly satisfied with safety precautions for bulky freight cargo.", now.minusDays(3), "RESOLVED"),
            new CustomerInteraction("Reliance Ops", "CALL", "Updated transport schedule coordinates for Tuticorin shipment.", now.minusHours(6), "RESOLVED")
        ));
    }

    private void seedEmployees() {
        employeeRepository.saveAll(Arrays.asList(
            new Employee("EMP-2001", "Karthik Raja", "LOGISTICS", "Senior Driver", "ACTIVE", 0.98, 4.8, 0.97),
            new Employee("EMP-2002", "Subramanian P", "LOGISTICS", "Fleet Operations Driver", "ACTIVE", 0.96, 4.6, 0.94),
            new Employee("EMP-2003", "Ganesh Kumar", "LOGISTICS", "Heavy Freight Operator", "ACTIVE", 0.95, 4.7, 0.95),
            new Employee("EMP-2004", "Mani Maran", "LOGISTICS", "Last-Mile Delivery Executive", "ACTIVE", 0.99, 4.9, 0.98),
            new Employee("EMP-2005", "Arun Prasath", "LOGISTICS", "Interstate Fleet Driver", "ACTIVE", 0.92, 4.3, 0.89),
            new Employee("EMP-2006", "Vijay Kumar", "LOGISTICS", "Delivery Partner", "ACTIVE", 0.94, 4.4, 0.91),
            new Employee("EMP-3001", "Rajesh Khanna", "BANKING", "Secure Transit Officer", "ACTIVE", 0.99, 4.9, 0.99),
            new Employee("EMP-3002", "Sekar Pandian", "BANKING", "Armed Transit Guard", "ACTIVE", 0.97, 4.7, 0.96),
            new Employee("EMP-4001", "Senthil Nathan", "ADMIN", "Operations Coordinator", "ACTIVE", 0.98, 4.8, 0.97),
            new Employee("EMP-4002", "Meena Kumari", "ADMIN", "Customer Relationship Specialist", "ACTIVE", 0.99, 4.9, 0.98)
        ));
    }

    private void seedRisks() {
        riskRepository.saveAll(Arrays.asList(
            new GlobalRisk("Suez Canal Port Congestion", "CRITICAL", "Middle East, Europe-Asia Trade", "5-7 Days", "Re-route freight around Cape of Good Hope or buffer inventory levels.", 82.0),
            new GlobalRisk("South India Monsoon Disruptions", "HIGH", "Chennai, Madurai, Tuticorin Routes", "1-2 Days", "Initiate bypass routes via interior highways; secure moisture-proof cargo wrapping.", 65.0),
            new GlobalRisk("Fuel Price Escalation (Crude Volatility)", "MEDIUM", "Global Operations, All Fleets", "N/A (Cost Impact)", "Adjust fuel surcharge indexing; optimize dispatch routes to reduce empty mileage.", 45.0),
            new GlobalRisk("Ennore Port Labor Strike", "HIGH", "Ennore Port & North Chennai Corridor", "2-3 Days", "Divert incoming containers to Kattupalli or Chennai Port; schedule road transfers.", 70.0),
            new GlobalRisk("Geopolitical Strain in Red Sea Corridor", "CRITICAL", "International Shipping Lanes", "7-10 Days", "Coordinate with marine insurers; prioritize shipping contracts utilizing air/rail alternatives.", 88.0)
        ));
    }
}
