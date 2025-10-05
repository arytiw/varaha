package com.police_Microservice.Police.Model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Document(collection = "police")
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter

public class Police {
    @Id
    private String id;
    private String name;
    private String station;
    private String designation;
    private String contactNumber;

    
    
}
