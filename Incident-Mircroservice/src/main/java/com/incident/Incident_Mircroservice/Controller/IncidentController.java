package com.incident.Incident_Mircroservice.Controller;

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

import com.incident.Incident_Mircroservice.Model.Incident;
import com.incident.Incident_Mircroservice.Service.IncidentService;

import jakarta.validation.Valid;



@RestController
@RequestMapping("/incident-microservice/incident")
public class IncidentController {

    @Autowired
    private IncidentService incidentService;

    @PostMapping
    public ResponseEntity<Incident> createIncident(@Valid @RequestBody Incident incident) {
        Incident saved = incidentService.createIncident(incident);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/{incidentId}")
    public ResponseEntity<Incident> getIncidentById(@PathVariable String incidentId) {
        Optional<Incident> incident = incidentService.getIncidentById(incidentId);
        return incident.map(ResponseEntity::ok)
                       .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/trip/{tripId}")
    public ResponseEntity<List<Incident>> getIncidentsByTripId(@PathVariable String tripId) {
        List<Incident> incidents = incidentService.getIncidentsByTripId(tripId);
        return ResponseEntity.ok(incidents);
    }

    @DeleteMapping("/{incidentId}")
    public ResponseEntity<Void> deleteIncident(@PathVariable String incidentId) {
        incidentService.deleteIncidentById(incidentId);
        return ResponseEntity.noContent().build();
    }
}
