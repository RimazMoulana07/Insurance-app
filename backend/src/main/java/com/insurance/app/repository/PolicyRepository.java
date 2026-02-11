package com.insurance.app.repository;

import com.insurance.app.model.Policy;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface PolicyRepository extends JpaRepository<Policy, Long> {
    List<Policy> findByOwnerKeycloakId(String keycloakId);

    List<Policy> findByPolicyNumberContainingIgnoreCase(String policyNumber);
}
