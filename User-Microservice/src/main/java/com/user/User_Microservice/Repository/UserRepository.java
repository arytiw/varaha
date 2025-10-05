package com.user.User_Microservice.Repository;

import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.user.User_Microservice.Model.User;

public interface UserRepository extends MongoRepository<User, String>{
    Optional<User> findByEmail(String email);
}
