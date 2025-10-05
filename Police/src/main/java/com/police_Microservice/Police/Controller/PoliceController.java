package com.police_Microservice.Police.Controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.police_Microservice.Police.Model.Police;
import com.police_Microservice.Police.Service.PoliceService;

@RestController
@RequestMapping("/police-microservice/police")
public class PoliceController {

    @Autowired
    private PoliceService policeService;

    @PostMapping
    public ResponseEntity<Police> addPolice(@RequestBody Police police) {
        return ResponseEntity.ok(policeService.createPolice(police));
    }

    @GetMapping
    public ResponseEntity<List<Police>> getAllPolice() {
        return ResponseEntity.ok(policeService.getAllPolice());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Police> getPoliceById(@PathVariable String id) {
        Optional<Police> police = policeService.getPoliceById(id);
        return police.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePolice(@PathVariable String id) {
        policeService.deletePolice(id);
        return ResponseEntity.noContent().build();
    }
}
