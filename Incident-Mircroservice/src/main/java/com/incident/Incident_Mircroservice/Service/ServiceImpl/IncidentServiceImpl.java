package com.incident.Incident_Mircroservice.Service.ServiceImpl;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.incident.Incident_Mircroservice.Model.Incident;
import com.incident.Incident_Mircroservice.Repository.IncidentRepository;
import com.incident.Incident_Mircroservice.Service.IncidentService;

@Service
public class IncidentServiceImpl implements IncidentService{

    
    private final IncidentRepository incidentRepository;
    

    public IncidentServiceImpl(IncidentRepository incidentRepository) {
        this.incidentRepository = incidentRepository;
    }


    @Override
    public Incident createIncident(Incident incident) {
        incident.setTimestamp(LocalDateTime.now()); // Assign backend timestamp here
        return incidentRepository.save(incident);
    }


    @Override
    public Optional<Incident> getIncidentById(String incidentId) {
        return incidentRepository.findById(incidentId);
    }


    @Override
    public List<Incident> getIncidentsByTripId(String tripId) {
        return incidentRepository.findByTripId(tripId);
    }


    @Override
    public void deleteIncidentById(String incidentId) {
        incidentRepository.deleteById(incidentId);
    }

   
}
