package com.trip.Trip_Mircroservice.Service;

import java.util.List;
import java.util.Optional;

import com.trip.Trip_Mircroservice.Model.Activity;

public interface ActivityService {
    public Activity saveActivity(Activity activity);
    public Optional<Activity> getActivityById(String activityId);
    public List<Activity> getActivitiesByTripId(String tripId);
    public void deleteActivityById(String activityId);
    

}
