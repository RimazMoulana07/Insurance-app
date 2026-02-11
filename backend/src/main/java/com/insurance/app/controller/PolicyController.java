package com.insurance.app.controller;

import com.insurance.app.model.Policy;
import com.insurance.app.service.PolicyService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Slf4j
@RestController
@RequestMapping("/api/policies")
@RequiredArgsConstructor
public class PolicyController {

    private final PolicyService policyService;

    @GetMapping
    public List<Policy> getPolicies(@AuthenticationPrincipal Jwt jwt) {
        String keycloakId = jwt.getSubject();
        log.info("GET /api/policies - User: {}", keycloakId);
        return policyService.getPoliciesByUser(keycloakId);
    }

    @PostMapping
    public ResponseEntity<Policy> createPolicy(@RequestBody Policy policy) {
        log.info("POST /api/policies - Creating policy: {}", policy.getPolicyNumber());
        return ResponseEntity.ok(policyService.createPolicy(policy));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Policy> getPolicy(@PathVariable Long id) {
        log.info("GET /api/policies/{} - Fetching policy details", id);
        return ResponseEntity.ok(policyService.getPolicyById(id));
    }
}
