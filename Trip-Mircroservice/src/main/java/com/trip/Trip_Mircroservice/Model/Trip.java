package com.trip.Trip_Mircroservice.Model;

import java.time.LocalDate;
import java.time.LocalDateTime;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import jakarta.validation.constraints.Pattern;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Document(collection = "trips")
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Data
public class Trip {

    @Id
    private String tripId;  // MongoDB-generated id (string/ObjectId)

    @NotBlank(message = "UserId is mandatory")
    private String userId;  // FK → User.userId

    @NotBlank(message = "Source is mandatory")
    @Size(min = 2, max = 100, message = "Source must be between 2 and 100 characters")
    private String source;

    @NotBlank(message = "Destination is mandatory")
    @Size(min = 2, max = 100, message = "Destination must be between 2 and 100 characters")
    private String destination;

    @NotNull(message = "Start date is mandatory")
    @FutureOrPresent(message = "Start date cannot be in the past")
    private LocalDate startDate;

    @NotNull(message = "End date is mandatory")
    @FutureOrPresent(message = "End date cannot be in the past")
    private LocalDate endDate;

    @NotBlank(message = "Status is mandatory")
    @Pattern(
        regexp = "^(PLANNED|ONGOING|COMPLETED|CANCELLED)$",
        message = "Status must be one of: PLANNED, ONGOING, COMPLETED, CANCELLED"
    )
    private String status;

    //When we enter the trip at starting time we don't enter contract address it's entered when you made transaction of the Trip on chain
    @Pattern(
        regexp = "^(0x)?[0-9a-fA-F]{40}$",
        message = "Invalid blockchain contract address"
    )
    private String contractAddr;

    @Size(max = 255, message = "Itinerary title must not exceed 255 characters")
    private String itineraryTitle;

    private LocalDateTime itineraryCreatedAt; // optional metadata


    private String digitalId;           // The unique digital ID assigned by blockchain
    private String blockchainTxHash;    // Transaction hash from blockchain
    private String ipfsCid;            // IPFS CID for trip data
    private boolean blockchainVerified;




}
