package com.user.User_Microservice.Service.ServiceImpl;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.user.User_Microservice.Model.KYC;
import com.user.User_Microservice.Model.User;
import com.user.User_Microservice.Repository.KYCRepository;
import com.user.User_Microservice.Service.KYCService;
import com.user.User_Microservice.Service.UserService;

@Service
public class KYCServiceImpl implements KYCService {

    @Autowired
    private KYCRepository kycRepository;

    public KYC saveKYC(KYC kyc) {
        // Optional: Check for existing KYC for the user to enforce one-to-one
        if (kycRepository.existsByUserId(kyc.getUserId())) {
            throw new IllegalStateException("KYC already exists for user: " + kyc.getUserId());
        }
        return kycRepository.save(kyc);
    }

    public Optional<KYC> getKYCByUserId(String userId) {
        return kycRepository.findByUserId(userId);
    }

    public KYC updateKYCStatus(String userId, String status, LocalDateTime verifiedAt) {
        Optional<KYC> optionalKyc = kycRepository.findByUserId(userId);
        if (optionalKyc.isPresent()) {
            KYC kyc = optionalKyc.get();
            kyc.setVerifiedStatus(status);
            kyc.setVerifiedAt(verifiedAt);
            return kycRepository.save(kyc);
        } else {
            throw new IllegalStateException("KYC not found for user: " + userId);
        }
    }

   

}   