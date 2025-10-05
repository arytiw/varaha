package com.user.User_Microservice.Controller;

import java.time.LocalDateTime;
import java.util.Optional;

import jakarta.validation.Valid;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.user.User_Microservice.Model.KYC;
import com.user.User_Microservice.Service.KYCService;

@RestController
@RequestMapping("/user-micro/kyc")
public class KYCController {

    @Autowired
    private KYCService kycService;

    @PostMapping
    public ResponseEntity<KYC> createKYC(@Valid @RequestBody KYC kyc) {
        KYC savedKyc = kycService.saveKYC(kyc);
        return ResponseEntity.ok(savedKyc);
    }

    @GetMapping("/{userId}")
    public ResponseEntity<KYC> getKYCByUserId(@PathVariable String userId) {
        Optional<KYC> kyc = kycService.getKYCByUserId(userId);
        return kyc.map(ResponseEntity::ok)
                  .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{userId}/status")
    public ResponseEntity<KYC> updateKYCStatus(@PathVariable String userId,
                                               @RequestParam String status) {
        KYC updatedKyc = kycService.updateKYCStatus(userId, status, LocalDateTime.now());
        return ResponseEntity.ok(updatedKyc);
    }
}