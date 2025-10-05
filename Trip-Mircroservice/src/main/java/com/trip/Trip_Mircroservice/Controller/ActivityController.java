package com.trip.Trip_Mircroservice.Controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.trip.Trip_Mircroservice.Model.Activity;
import com.trip.Trip_Mircroservice.Service.ActivityService;

@RestController
@RequestMapping("/trip-microservice/Activity")
public class ActivityController {

    @Autowired
    private ActivityService activityService;

    @PostMapping
    public ResponseEntity<Activity> createActivity(@RequestBody Activity activity) {
        Activity saved = activityService.saveActivity(activity);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/{activityId}")
    public ResponseEntity<Activity> getActivityById(@PathVariable String activityId) {
        Optional<Activity> activity = activityService.getActivityById(activityId);
        return activity.map(ResponseEntity::ok)
                       .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/trip/{tripId}")
    public ResponseEntity<List<Activity>> getActivitiesByTripId(@PathVariable String tripId) {
        List<Activity> activities = activityService.getActivitiesByTripId(tripId);
        return ResponseEntity.ok(activities);
    }

    @DeleteMapping("/{activityId}")
    public ResponseEntity<Void> deleteActivity(@PathVariable String activityId) {
        activityService.deleteActivityById(activityId);
        return ResponseEntity.noContent().build();
    }
}