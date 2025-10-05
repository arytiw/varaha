package com.trip.Trip_Mircroservice.Service.ServiceImpl;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.trip.Trip_Mircroservice.Model.Activity;
import com.trip.Trip_Mircroservice.Repository.ActivityRepository;
import com.trip.Trip_Mircroservice.Service.ActivityService;

@Service
public class ActivityServiceImpl implements ActivityService{

    
    private final ActivityRepository activityRepository;


    public ActivityServiceImpl(ActivityRepository activityRepository) {
        this.activityRepository = activityRepository;
    }


    @Override
    public Activity saveActivity(Activity activity) {
        return activityRepository.save(activity);
    }

    @Override
    public Optional<Activity> getActivityById(String activityId) {
        return activityRepository.findByActivityId(activityId);
    }

    @Override
    public List<Activity> getActivitiesByTripId(String tripId) {
        return activityRepository.findByTripId(tripId);
    }

    @Override
    public void deleteActivityById(String activityId) {
        activityRepository.deleteById(activityId);
    }
}
