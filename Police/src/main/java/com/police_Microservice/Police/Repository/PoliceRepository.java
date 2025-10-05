package com.police_Microservice.Police.Repository;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.police_Microservice.Police.Model.Police;

public interface PoliceRepository extends MongoRepository<Police, String> {
}
