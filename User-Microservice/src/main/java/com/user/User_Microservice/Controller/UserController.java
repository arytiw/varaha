package com.user.User_Microservice.Controller;

import java.util.List;
import java.util.Optional;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.user.User_Microservice.Model.User;
import com.user.User_Microservice.Service.UserService;

import jakarta.validation.Valid;


@RestController
@RequestMapping("/user-micro/users")
public class UserController {



    private final UserService userserv;
    
    

    public UserController(UserService userserv) {
        this.userserv = userserv;
    }

    @PostMapping
    public ResponseEntity<User> addUser(@Valid @RequestBody User u){
        return ResponseEntity.ok(userserv.createUser(u));
    }

    @GetMapping("/{id}")
    public  ResponseEntity<Optional<User>> findByIdUser(@PathVariable String id){
        Optional<User> found = userserv.getUser(id);
        if(found == null){
            return ResponseEntity.notFound().build();
        }
        
        return ResponseEntity.of(Optional.of(found));
    }


    @GetMapping
    public  ResponseEntity<List<User>> findAllTheUser(){
        return ResponseEntity.ok(userserv.getAllUsers());
    }

    @DeleteMapping("/{id}")
    public  void delTheUser(@PathVariable String id){
        userserv.deleteUser(id);
    }

    

}
