package com.insurance.app.controller;

import com.insurance.app.model.Claim;
import com.insurance.app.service.ClaimService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Slf4j
@RestController
@RequestMapping("/api/claims")
@RequiredArgsConstructor
public class ClaimController {

    private final ClaimService claimService;

    @GetMapping
    public List<Claim> getClaims(@AuthenticationPrincipal Jwt jwt) {
        String keycloakId = jwt.getSubject();
        log.info("GET /api/claims - User: {}", keycloakId);
        return claimService.getClaimsByUser(keycloakId);
    }

    @PostMapping
    public ResponseEntity<Claim> submitClaim(@RequestBody Claim claim) {
        log.info("POST /api/claims - Submitting claim: {}", claim.getClaimNumber());
        return ResponseEntity.ok(claimService.submitClaim(claim));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<Claim> updateStatus(@PathVariable Long id, @RequestParam String status) {
        log.info("PATCH /api/claims/{}/status - Updating to: {}", id, status);
        return ResponseEntity.ok(claimService.updateClaimStatus(id, status));
    }
}
