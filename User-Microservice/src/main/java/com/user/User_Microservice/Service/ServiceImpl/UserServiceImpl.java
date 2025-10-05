package com.user.User_Microservice.Service.ServiceImpl;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.user.User_Microservice.Model.User;
import com.user.User_Microservice.Repository.UserRepository;
import com.user.User_Microservice.Service.UserService;


@Service
public class UserServiceImpl implements UserService {

    private static UserRepository userrepo;

    public UserServiceImpl(UserRepository UserRepository) {
        this.userrepo = UserRepository;
    }


    @Override
    public User createUser(User dto) {
        User saved = userrepo.save(dto);
        return saved;
    }

    @Override
    public Optional<User> getUser(String id) {
        return userrepo.findById(id);
    }

    @Override
    public List<User> getAllUsers() {
        return userrepo.findAll();
    }

    @Override
    public void deleteUser(String id) {
        userrepo.deleteById(id);;
    }

    

}
