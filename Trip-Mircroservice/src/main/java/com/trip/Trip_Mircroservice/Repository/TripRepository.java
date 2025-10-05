package com.trip.Trip_Mircroservice.Repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.trip.Trip_Mircroservice.Model.Trip;

public interface TripRepository extends MongoRepository<Trip, String> {
    List<Trip> findByUserId(String userId);
    Optional<Trip> findByTripId(String tripId);
}
