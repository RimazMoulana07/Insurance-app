package com.insurance.app.service;

import com.insurance.app.model.Policy;
import com.insurance.app.repository.PolicyRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class PolicyServiceTest {

    @Mock
    private PolicyRepository policyRepository;

    @InjectMocks
    private PolicyService policyService;

    private Policy testPolicy;

    @BeforeEach
    void setUp() {
        testPolicy = new Policy();
        testPolicy.setId(1L);
        testPolicy.setPolicyNumber("POL-123");
        testPolicy.setType("LIFE");
    }

    @Test
    void getAllPolicies_ShouldReturnList() {
        when(policyRepository.findAll()).thenReturn(Arrays.asList(testPolicy));

        List<Policy> result = policyService.getAllPolicies();

        assertEquals(1, result.size());
        verify(policyRepository, times(1)).findAll();
    }

    @Test
    void getPoliciesByUser_ShouldReturnList() {
        String keycloakId = "user-123";
        when(policyRepository.findByOwnerKeycloakId(keycloakId)).thenReturn(Arrays.asList(testPolicy));

        List<Policy> result = policyService.getPoliciesByUser(keycloakId);

        assertEquals(1, result.size());
        verify(policyRepository, times(1)).findByOwnerKeycloakId(keycloakId);
    }

    @Test
    void createPolicy_ShouldReturnSavedPolicy() {
        when(policyRepository.save(testPolicy)).thenReturn(testPolicy);

        Policy result = policyService.createPolicy(testPolicy);

        assertNotNull(result);
        assertEquals("POL-123", result.getPolicyNumber());
        verify(policyRepository, times(1)).save(testPolicy);
    }

    @Test
    void getPolicyById_WhenFound_ShouldReturnPolicy() {
        when(policyRepository.findById(1L)).thenReturn(Optional.of(testPolicy));

        Policy result = policyService.getPolicyById(1L);

        assertNotNull(result);
        assertEquals(1L, result.getId());
    }

    @Test
    void getPolicyById_WhenNotFound_ShouldThrowException() {
        when(policyRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(RuntimeException.class, () -> policyService.getPolicyById(99L));
    }
}
