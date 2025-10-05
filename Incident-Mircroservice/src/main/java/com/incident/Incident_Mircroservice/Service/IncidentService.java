package com.incident.Incident_Mircroservice.Service;

import java.util.List;
import java.util.Optional;

import com.incident.Incident_Mircroservice.Model.Incident;

public interface IncidentService {
    public Incident createIncident(Incident incident);
    public Optional<Incident> getIncidentById(String incidentId);
    public List<Incident> getIncidentsByTripId(String tripId);
    public void deleteIncidentById(String incidentId);
    
}
