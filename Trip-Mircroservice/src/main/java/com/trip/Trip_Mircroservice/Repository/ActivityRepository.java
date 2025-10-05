package com.trip.Trip_Mircroservice.Repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.trip.Trip_Mircroservice.Model.Activity;

public interface ActivityRepository extends MongoRepository<Activity, String> {
    List<Activity> findByTripId(String tripId);
    Optional<Activity> findByActivityId(String activityId);
}