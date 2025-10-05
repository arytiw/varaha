package com.user.User_Microservice.Service;

import java.time.LocalDateTime;
import java.util.Optional;

import com.user.User_Microservice.Model.KYC;

public interface KYCService {

    public KYC saveKYC(KYC kyc);
    public Optional<KYC> getKYCByUserId(String userId);

    public KYC updateKYCStatus(String userId, String status, LocalDateTime verifiedAt);

}
