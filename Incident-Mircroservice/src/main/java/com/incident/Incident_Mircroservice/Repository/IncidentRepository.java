package com.incident.Incident_Mircroservice.Repository;

import  java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.incident.Incident_Mircroservice.Model.Incident;


public interface IncidentRepository extends MongoRepository<Incident, String> {
    List<Incident> findByTripId(String tripId);
}
