package com.insurance.app.repository;

import com.insurance.app.model.Claim;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ClaimRepository extends JpaRepository<Claim, Long> {
    List<Claim> findByClaimantKeycloakId(String keycloakId);

    List<Claim> findByStatus(String status);

    long countByClaimantKeycloakId(String keycloakId);

    long countByClaimantKeycloakIdAndStatus(String keycloakId, String status);
}
