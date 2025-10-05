package com.police_Microservice.Police.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.police_Microservice.Police.Model.Police;
import com.police_Microservice.Police.Repository.PoliceRepository;

@Service
public class PoliceService {
    @Autowired
    private PoliceRepository policeRepo;

    public Police createPolice(Police police) {
        return policeRepo.save(police);
    }

    public List<Police> getAllPolice() {
        return policeRepo.findAll();
    }

    public Optional<Police> getPoliceById(String id) {
        return policeRepo.findById(id);
    }

    public void deletePolice(String id) {
        policeRepo.deleteById(id);
    }
}