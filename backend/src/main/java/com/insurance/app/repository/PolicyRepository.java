package com.insurance.app.repository;

import com.insurance.app.model.Policy;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface PolicyRepository extends JpaRepository<Policy, Long> {
    List<Policy> findByOwnerKeycloakId(String keycloakId);

    Optional<Policy> findByPolicyNumber(String policyNumber);

    long countByOwnerKeycloakIdAndStatus(String keycloakId, String status);
}
