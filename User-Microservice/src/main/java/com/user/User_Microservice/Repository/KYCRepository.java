package com.user.User_Microservice.Repository;

import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.user.User_Microservice.Model.KYC;

public interface KYCRepository extends MongoRepository<KYC, String> {
    Optional<KYC> findByUserId(String userId);   // To find KYC by userId (one-to-one)
    
    boolean existsByUserId(String userId);       // To check if KYC already exists for a user
}
