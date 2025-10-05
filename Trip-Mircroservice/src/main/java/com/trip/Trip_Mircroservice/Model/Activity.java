package com.trip.Trip_Mircroservice.Model;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


@Document
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Data
public class Activity {
    @Id
    private String activityId;
    private String tripId;
    private String userId;
    private String status;
    private List<LocationPoint> locations; // batch of location/time entries

}


class LocationPoint {
    private double latitude;
    private double longitude;
    private LocalDateTime timestamp;
    public double getLatitude() {
        return latitude;
    }
    public void setLatitude(double latitude) {
        this.latitude = latitude;
    }
    public double getLongitude() {
        return longitude;
    }
    public void setLongitude(double longitude) {
        this.longitude = longitude;
    }
    public LocalDateTime getTimestamp() {
        return timestamp;
    }
    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }
    public LocationPoint() {
    }
    public LocationPoint(double latitude, double longitude, LocalDateTime timestamp) {
        this.latitude = latitude;
        this.longitude = longitude;
        this.timestamp = timestamp;
    }
    
    
}
