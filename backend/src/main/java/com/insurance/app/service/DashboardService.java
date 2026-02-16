package com.insurance.app.service;

import com.insurance.app.dto.DashboardStats;
import com.insurance.app.dto.MonthlyData;
import com.insurance.app.repository.ClaimRepository;

import com.insurance.app.repository.PolicyRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;

import java.util.Arrays;
import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class DashboardService {

    private final PolicyRepository policyRepository;
    private final ClaimRepository claimRepository;

    public DashboardStats getStats(String keycloakId) {
        log.info("Generating dashboard stats for user: {}", keycloakId);

        // Aggregate premium from active policies for revenue
        BigDecimal revenue = policyRepository.findByOwnerKeycloakId(keycloakId)
                .stream()
                .filter(p -> "ACTIVE".equalsIgnoreCase(p.getStatus()))
                .map(p -> p.getPremium())
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        // Generate mock historical data for charts
        List<MonthlyData> historicalData = Arrays.asList(
                new MonthlyData("Jan", 12, new BigDecimal("15000")),
                new MonthlyData("Feb", 18, new BigDecimal("22000")),
                new MonthlyData("Mar", 25, new BigDecimal("31000")),
                new MonthlyData("Apr", 32, new BigDecimal("45000")),
                new MonthlyData("May", 40, new BigDecimal("52000")),
                new MonthlyData("Jun", 45, new BigDecimal("60000")));

        return DashboardStats.builder()
                .activePolicies(policyRepository.countByOwnerKeycloakIdAndStatus(keycloakId, "ACTIVE"))
                .totalClaims(claimRepository.countByClaimantKeycloakId(keycloakId))
                .pendingApprovals(claimRepository.countByClaimantKeycloakIdAndStatus(keycloakId, "PENDING"))
                .monthlyRevenue(revenue)
                .historicalData(historicalData)
                .build();
    }
}
