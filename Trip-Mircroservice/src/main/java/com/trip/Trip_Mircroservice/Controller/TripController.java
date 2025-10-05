package com.trip.Trip_Mircroservice.Controller;

import java.util.List;
import java.util.Optional;
import java.util.concurrent.CompletableFuture;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import com.trip.Trip_Mircroservice.Model.Trip;
import com.trip.Trip_Mircroservice.Model.User;
import com.trip.Trip_Mircroservice.Service.TripService;

import org.springframework.core.ParameterizedTypeReference;

import org.springframework.http.HttpMethod;



@RestController
@RequestMapping("/trip-microservice/trip")
public class TripController {

    @Autowired
    private RestTemplate resttemp;

    @Autowired
    private TripService tripService;


    @PostMapping("/blockchain")
    public CompletableFuture<ResponseEntity<Trip>> createTripWithBlockchain(@RequestBody Trip trip) {
        return tripService.createTripWithBlockchain(trip)
            .thenApply(savedTrip -> ResponseEntity.ok(savedTrip))
            .exceptionally(throwable -> ResponseEntity.status(500).build());
    }



    @PostMapping
    public ResponseEntity<Trip> createTrip(@RequestBody Trip trip) {
        Trip saved = tripService.createTrip(trip);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/{tripId}")
    public ResponseEntity<Trip> getTripById(@PathVariable String tripId) {
        Optional<Trip> trip = tripService.getTripById(tripId);
        return trip.map(ResponseEntity::ok)
                   .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Trip>> getTripsByUserId(@PathVariable String userId) {
        List<Trip> trips = tripService.getTripsByUserId(userId);
        return ResponseEntity.ok(trips);
    }

    @PutMapping("/{tripId}")
    public ResponseEntity<Trip> updateTrip(@PathVariable String tripId, @RequestBody Trip tripUpdate) {
        Trip updated = tripService.updateTrip(tripId, tripUpdate);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{tripId}")
    public ResponseEntity<Void> deleteTrip(@PathVariable String tripId) {
        tripService.deleteTrip(tripId);
        return ResponseEntity.noContent().build();
    }


    @GetMapping("/user-microservicepost")
    public ResponseEntity<List<User>> addUser() {
        String userurl = "http://localhost:9721/user-micro/users";

        ResponseEntity<List<User>> res = resttemp.exchange(userurl,HttpMethod.GET,null,new ParameterizedTypeReference<List<User>>() {});

        return ResponseEntity.status(res.getStatusCode()).body(res.getBody());
    }



}
