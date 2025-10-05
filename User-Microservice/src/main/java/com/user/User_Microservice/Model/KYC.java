package com.user.User_Microservice.Model;

import java.time.LocalDateTime;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Document
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Data
public class KYC {

    @Id
    private String kycId;

    @NotNull(message = "UserId is required")
    private String userId;

    @NotBlank(message = "Aadhaar number is mandatory")
    @Pattern(regexp = "^[0-9]{12}$", message = "Aadhaar number must be 12 digits")
    private String aadhaarNo;

    @NotBlank(message = "Document hash is mandatory")
    private String docHash;

    @NotBlank(message = "Document CID is mandatory")
    private String docCid;          // IPFS CID

    @NotBlank(message = "Verified status is mandatory")
    @Pattern(regexp = "pending|verified|rejected", flags = Pattern.Flag.CASE_INSENSITIVE, message = "Status must be pending, verified or rejected")
    private String verifiedStatus;  // pending / verified / rejected

    // verifiedAt can be nullable until verification is done
    private LocalDateTime verifiedAt;
}
