package com.trip.Trip_Mircroservice.Service.ServiceImpl;

import java.util.List;
import java.util.Optional;
import java.util.concurrent.CompletableFuture;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.trip.Trip_Mircroservice.Model.Trip;
import com.trip.Trip_Mircroservice.Repository.TripRepository;
import com.trip.Trip_Mircroservice.Service.BlockchainService;
import com.trip.Trip_Mircroservice.Service.TripService;

@Service
public class TripServiceImpl implements TripService{

    
    private final TripRepository tripRepository;
    

    @Autowired
    private BlockchainService blockchainService;



    public TripServiceImpl(TripRepository tripRepository) {
        this.tripRepository = tripRepository;
    }



    public CompletableFuture<Trip> createTripWithBlockchain(Trip trip) {
        // Generate test CID (in production, this would come from IPFS)
        String testCid = "QmTest" + System.currentTimeMillis();
        
        // First save trip to database
        Trip savedTrip = tripRepository.save(trip);
        
        // Then create on blockchain asynchronously
        return blockchainService.createTripOnBlockchain(trip.getUserId(), trip.getTripId(), testCid)
            .thenApply(digitalId -> {
                // Update trip with blockchain data
                savedTrip.setDigitalId(digitalId);
                savedTrip.setIpfsCid(testCid);
                savedTrip.setBlockchainVerified(true);
                
                return tripRepository.save(savedTrip);
            })
            .exceptionally(throwable -> {
                // If blockchain fails, mark as unverified but keep the trip
                savedTrip.setBlockchainVerified(false);
                tripRepository.save(savedTrip);
                throw new RuntimeException("Blockchain transaction failed: " + throwable.getMessage());
            });
    }



    @Override

    public Trip createTrip(Trip trip) {
        return tripRepository.save(trip);
    }

    @Override

    public Optional<Trip> getTripById(String tripId) {
        return tripRepository.findByTripId(tripId);
    }

    @Override
    public List<Trip> getTripsByUserId(String userId) {
        return tripRepository.findByUserId(userId);
    }

    @Override

    public Trip updateTrip(String tripId, Trip tripUpdate) {
        Optional<Trip> optionalTrip = getTripById(tripId);
        if (!optionalTrip.isPresent()) {
            throw new IllegalStateException("Trip not found: " + tripId);
        }
        Trip trip = optionalTrip.get();
        // Update any updatable fields needed
        trip.setStatus(tripUpdate.getStatus());
        trip.setContractAddr(tripUpdate.getContractAddr());
        // Other fields as needed ...
        return tripRepository.save(trip);
    }


    @Override
    public void deleteTrip(String tripId) {
        tripRepository.deleteById(tripId);
    }
}
