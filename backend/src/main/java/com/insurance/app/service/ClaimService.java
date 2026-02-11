package com.insurance.app.service;

import com.insurance.app.model.Claim;
import com.insurance.app.repository.ClaimRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class ClaimService {
    private final ClaimRepository claimRepository;

    public List<Claim> getAllClaims() {
        log.info("Fetching all claims");
        return claimRepository.findAll();
    }

    public List<Claim> getClaimsByUser(String keycloakId) {
        log.info("Fetching claims for user: {}", keycloakId);
        return claimRepository.findByClaimantKeycloakId(keycloakId);
    }

    public Claim submitClaim(Claim claim) {
        log.info("Submitting new claim: {}", claim.getClaimNumber());
        return claimRepository.save(claim);
    }

    public Claim getClaimById(Long id) {
        log.info("Fetching claim with ID: {}", id);
        return claimRepository.findById(id).orElseThrow(() -> {
            log.error("Claim not found with ID: {}", id);
            return new RuntimeException("Claim not found");
        });
    }

    public Claim updateClaimStatus(Long id, String status) {
        log.info("Updating status for claim ID: {} to {}", id, status);
        Claim claim = getClaimById(id);
        claim.setStatus(status);
        return claimRepository.save(claim);
    }
}
