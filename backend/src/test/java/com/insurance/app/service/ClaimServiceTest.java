package com.insurance.app.service;

import com.insurance.app.model.Claim;
import com.insurance.app.repository.ClaimRepository;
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
public class ClaimServiceTest {

    @Mock
    private ClaimRepository claimRepository;

    @InjectMocks
    private ClaimService claimService;

    private Claim testClaim;

    @BeforeEach
    void setUp() {
        testClaim = new Claim();
        testClaim.setId(1L);
        testClaim.setClaimNumber("CLM-123");
        testClaim.setStatus("PENDING");
    }

    @Test
    void getAllClaims_ShouldReturnList() {
        when(claimRepository.findAll()).thenReturn(Arrays.asList(testClaim));

        List<Claim> result = claimService.getAllClaims();

        assertEquals(1, result.size());
        verify(claimRepository, times(1)).findAll();
    }

    @Test
    void submitClaim_ShouldReturnSavedClaim() {
        when(claimRepository.save(testClaim)).thenReturn(testClaim);

        Claim result = claimService.submitClaim(testClaim);

        assertNotNull(result);
        assertEquals("CLM-123", result.getClaimNumber());
        verify(claimRepository, times(1)).save(testClaim);
    }

    @Test
    void updateClaimStatus_ShouldUpdateAndSave() {
        when(claimRepository.findById(1L)).thenReturn(Optional.of(testClaim));
        when(claimRepository.save(testClaim)).thenReturn(testClaim);

        Claim result = claimService.updateClaimStatus(1L, "APPROVED");

        assertEquals("APPROVED", result.getStatus());
        verify(claimRepository, times(1)).save(testClaim);
    }
}
