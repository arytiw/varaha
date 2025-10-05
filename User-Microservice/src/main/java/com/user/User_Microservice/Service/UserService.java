package com.user.User_Microservice.Service;

import java.util.List;
import java.util.Optional;

import com.user.User_Microservice.Model.User;

public interface UserService {
    User createUser(User dto);
    Optional<User> getUser(String id);
    List<User> getAllUsers();
    void deleteUser(String id);
}