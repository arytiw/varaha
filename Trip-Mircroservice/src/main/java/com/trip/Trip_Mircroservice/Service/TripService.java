package com.trip.Trip_Mircroservice.Service;

import java.util.List;
import java.util.Optional;
import java.util.concurrent.CompletableFuture;


import com.trip.Trip_Mircroservice.Model.Trip;

public interface TripService {


    

    public Trip createTrip(Trip trip);
    public Optional<Trip> getTripById(String tripId);
    public List<Trip> getTripsByUserId(String userId);
    public Trip updateTrip(String tripId, Trip tripUpdate);
    public void deleteTrip(String tripId);
    public CompletableFuture<Trip> createTripWithBlockchain(Trip trip);

}
