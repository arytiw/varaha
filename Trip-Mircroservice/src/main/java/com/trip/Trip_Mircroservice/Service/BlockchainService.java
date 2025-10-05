package com.trip.Trip_Mircroservice.Service;

import com.trip.Trip_Mircroservice.blockchain.TripStorage;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.web3j.crypto.Credentials;
import org.web3j.protocol.Web3j;
import org.web3j.protocol.core.methods.response.TransactionReceipt;
import org.web3j.tx.gas.DefaultGasProvider;
import org.web3j.tuples.generated.Tuple4;

import java.util.UUID;
import java.util.concurrent.CompletableFuture;

@Service
public class BlockchainService {

    private static final Logger logger = LoggerFactory.getLogger(BlockchainService.class);

    @Autowired
    private Web3j web3j;

    @Autowired
    private Credentials credentials;

    @Autowired
    private String contractAddress;

    public CompletableFuture<String> createTripOnBlockchain(String userId, String tripId, String cid) {
        return CompletableFuture.supplyAsync(() -> {
            try {
                // Generate unique digital ID for this trip
                String digitalId = generateDigitalId(userId, tripId);
                logger.info("Generated Digital ID: {}", digitalId);

                TripStorage contract = TripStorage.load(contractAddress, web3j, credentials, new DefaultGasProvider());
                logger.info("Loaded TripStorage contract at address {}", contractAddress);

                TransactionReceipt receipt = contract.createTrip(digitalId, cid, tripId).send();
                logger.info("Blockchain transaction receipt: status={}, txHash={}", receipt.getStatus(), receipt.getTransactionHash());

                if (receipt.isStatusOK()) {
                    logger.info("Blockchain transaction successful for digitalId: {}", digitalId);
                    return digitalId;
                } else {
                    logger.error("Transaction failed with status: {}", receipt.getStatus());
                    throw new RuntimeException("Transaction failed: " + receipt.getStatus());
                }
            } catch (Exception e) {
                logger.error("Failed to create trip on blockchain: ", e);
                throw new RuntimeException("Failed to create trip on blockchain: " + e.getMessage(), e);
            }
        });
    }

    public CompletableFuture<TripBlockchainData> getTripFromBlockchain(String digitalId) {
        return CompletableFuture.supplyAsync(() -> {
            try {
                TripStorage contract = TripStorage.load(contractAddress, web3j, credentials, new DefaultGasProvider());
                logger.info("Loaded TripStorage contract at address {}", contractAddress);

                Tuple4<String, String, String, String> result = contract.getTrip(digitalId).send();
                logger.info("Fetched trip from blockchain: uuid={}, cid={}, tripId={}, owner={}",
                        result.component1(), result.component2(), result.component3(), result.component4());

                return new TripBlockchainData(
                        result.component1(), // uuid (digitalId)
                        result.component2(), // cid
                        result.component3(), // tripId
                        result.component4()  // owner address
                );
            } catch (Exception e) {
                logger.error("Failed to get trip from blockchain: ", e);
                throw new RuntimeException("Failed to get trip from blockchain: " + e.getMessage(), e);
            }
        });
    }

    private String generateDigitalId(String userId, String tripId) {
        // Generate a unique digital ID combining userId, tripId and timestamp
        return UUID.nameUUIDFromBytes((userId + "-" + tripId + "-" + System.currentTimeMillis()).getBytes()).toString();
    }

    public static class TripBlockchainData {
        private String digitalId;
        private String cid;
        private String tripId;
        private String ownerAddress;

        public TripBlockchainData(String digitalId, String cid, String tripId, String ownerAddress) {
            this.digitalId = digitalId;
            this.cid = cid;
            this.tripId = tripId;
            this.ownerAddress = ownerAddress;
        }

        // Getters and setters
        public String getDigitalId() { return digitalId; }
        public void setDigitalId(String digitalId) { this.digitalId = digitalId; }
        public String getCid() { return cid; }
        public void setCid(String cid) { this.cid = cid; }
        public String getTripId() { return tripId; }
        public void setTripId(String tripId) { this.tripId = tripId; }
        public String getOwnerAddress() { return ownerAddress; }
        public void setOwnerAddress(String ownerAddress) { this.ownerAddress = ownerAddress; }
    }
}
