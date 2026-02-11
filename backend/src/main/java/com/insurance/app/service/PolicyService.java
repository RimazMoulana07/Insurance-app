package com.insurance.app.service;

import com.insurance.app.model.Policy;
import com.insurance.app.repository.PolicyRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class PolicyService {
    private final PolicyRepository policyRepository;

    public List<Policy> getAllPolicies() {
        log.info("Fetching all policies");
        return policyRepository.findAll();
    }

    public List<Policy> getPoliciesByUser(String keycloakId) {
        log.info("Fetching policies for user: {}", keycloakId);
        return policyRepository.findByOwnerKeycloakId(keycloakId);
    }

    public Policy createPolicy(Policy policy) {
        log.info("Creating new policy: {}", policy.getPolicyNumber());
        return policyRepository.save(policy);
    }

    public Policy getPolicyById(Long id) {
        log.info("Fetching policy with ID: {}", id);
        return policyRepository.findById(id).orElseThrow(() -> {
            log.error("Policy not found with ID: {}", id);
            return new RuntimeException("Policy not found");
        });
    }
}
