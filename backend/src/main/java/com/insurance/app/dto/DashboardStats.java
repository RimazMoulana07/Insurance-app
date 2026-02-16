package com.insurance.app.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardStats {
    private long activePolicies;
    private long totalClaims;
    private BigDecimal monthlyRevenue;
    private long pendingApprovals;
    private List<MonthlyData> historicalData;
}
