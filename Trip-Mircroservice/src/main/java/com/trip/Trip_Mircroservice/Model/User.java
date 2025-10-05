package com.trip.Trip_Mircroservice.Model;

import java.time.LocalDateTime;

import com.mongodb.annotations.Sealed;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class User {

    private String userId;
    private String name;
    private String email;
    private String phone;
    private String passwordHash;
    private LocalDateTime createdAt;

}
