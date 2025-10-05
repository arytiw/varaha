package com.incident.Incident_Mircroservice.Model;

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

@Document(collection = "incidents")
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Data
public class Incident {

    @Id
    private String incidentId;

    @NotBlank(message = "Trip ID is required")
    private String tripId;

    @NotBlank(message = "Type is required")
    @Pattern(regexp = "panic|theft|medical|other", flags = Pattern.Flag.CASE_INSENSITIVE,
             message = "Type must be panic, theft, medical, or other")
    private String type;

    @NotNull(message = "Latitude is required")
    private Double latitude;

    @NotNull(message = "Longitude is required")
    private Double longitude;

    private LocalDateTime timestamp; // will be assigned at backend

    @NotBlank(message = "Status is required")
    private String status;

    @NotBlank(message = "Contract address is required")
    private String contractAddr;
}