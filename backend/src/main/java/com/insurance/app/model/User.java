package com.insurance.app.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String keycloakId; // UUID from Keycloak

    @Column(nullable = false)
    private String email;

    private String firstName;
    private String lastName;

    // Role is managed in Keycloak, but can be mirrored here if needed for deeper
    // logic
}
