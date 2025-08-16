#pragma once
#include <string>
#include <vector>
#include <unordered_map>
#include <memory>
#include "../types/Character.h"

enum class LocationType {
    HOME,
    WORKPLACE,
    SCHOOL,
    GYM,
    LIBRARY,
    NIGHTCLUB,
    CAFE,
    RESTAURANT,
    SHOPPING_MALL,
    PARK,
    BEACH,
    HOSPITAL,
    POLICE_STATION,
    BANK,
    CINEMA,
    MUSEUM,
    CHURCH,
    SPORTS_CENTER,
    UNIVERSITY,
    PUB
};

enum class TransportMode {
    WALKING,
    CYCLING,
    BUS,
    CAR,
    TAXI,
    TRAIN
};

enum class EncounterType {
    FRIENDLY_STRANGER,
    ROMANTIC_INTEREST,
    JOB_OPPORTUNITY,
    CRIMINAL_ACTIVITY,
    ACCIDENT,
    CELEBRITY_SIGHTING,
    STREET_PERFORMER,
    LOST_ITEM,
    CHARITY_EVENT,
    PROTEST,
    EMERGENCY_SITUATION,
    NETWORKING_OPPORTUNITY
};

struct Location {
    LocationType type;
    std::string name;
    std::string address;
    std::string neighborhood; // Garthdee, Bridge of Don, etc.
    float x, y; // Coordinates on city map
    
    // Operating hours
    int openHour = 0;
    int closeHour = 24;
    std::vector<int> closedDays; // 0=Sunday, 1=Monday, etc.
    
    // Location properties
    float crowdLevel = 50.0f; // 0-100
    float safetyLevel = 80.0f; // 0-100
    float costLevel = 50.0f; // 0-100 (how expensive activities are)
    std::vector<std::string> availableActivities;
    std::unordered_map<std::string, float> activityCosts;
    
    // Requirements
    int minimumAge = 0;
    bool requiresMembership = false;
    float membershipCost = 0.0f;
    std::vector<std::string> dressCodes;
    
    bool IsOpen(int hour, int dayOfWeek) const;
    bool CanEnter(const Character& character) const;
    float GetActivityCost(const std::string& activity) const;
};

struct Transportation {
    TransportMode mode;
    float speed; // km/h
    float costPerKm = 0.0f;
    float comfortLevel = 50.0f;
    float reliabilityLevel = 90.0f;
    bool requiresOwnership = false;
    float purchaseCost = 0.0f;
    float maintenanceCost = 0.0f; // per month
    
    bool IsAvailable(const Character& character) const;
    float CalculateTravelTime(float distance) const;
    float CalculateTravelCost(float distance) const;
};

struct RandomEncounter {
    EncounterType type;
    std::string description;
    std::vector<std::string> choices;
    std::unordered_map<std::string, float> choiceOutcomes; // Choice -> outcome value
    float probability = 0.1f; // Base probability of occurring
    LocationType preferredLocation = LocationType::PARK;
    int timeOfDay = -1; // -1 for any time, otherwise specific hour
    
    bool CanOccur(const Character& character, const Location& location, int currentHour) const;
    void ProcessChoice(Character& character, const std::string& choice);
};

struct DailySchedule {
    struct ScheduleEntry {
        int startHour;
        int endHour;
        LocationType location;
        std::string activity;
        int priority = 5; // 1-10, higher = more important
        bool flexible = true;
        
        bool ConflictsWith(const ScheduleEntry& other) const;
    };
    
    std::vector<ScheduleEntry> entries;
    int dayOfWeek; // 0=Sunday, 1=Monday, etc.
    
    void AddEntry(const ScheduleEntry& entry);
    void RemoveEntry(int index);
    bool HasConflicts() const;
    std::vector<ScheduleEntry> GetFreeTime() const;
};

struct TravelPlan {
    LocationType destination;
    TransportMode transport;
    float estimatedTime; // in hours
    float estimatedCost;
    std::vector<LocationType> waypoints;
    bool isRoundTrip = true;
    
    void CalculateRoute(const Location& start, const Location& end);
    void OptimizeForCost();
    void OptimizeForTime();
};

class CityExplorationSystem {
public:
    CityExplorationSystem();
    
    // Location management
    void TravelToLocation(Character& character, LocationType destination, TransportMode transport);
    LocationType GetCurrentLocation(const Character& character) const;
    std::vector<LocationType> GetNearbyLocations(const Character& character, float radius) const;
    std::vector<std::string> GetAvailableActivities(const Character& character) const;
    
    // Activity system
    bool StartActivity(Character& character, const std::string& activity, float duration);
    void EndActivity(Character& character, const std::string& activityId);
    void ProcessActivityEffects(Character& character, const std::string& activity, float duration);
    
    // Transportation
    std::vector<TransportMode> GetAvailableTransport(const Character& character, LocationType destination) const;
    TravelPlan PlanRoute(const Character& character, LocationType destination, bool optimizeForCost = false);
    void ProcessTravel(Character& character, const TravelPlan& plan);
    bool PurchaseVehicle(Character& character, TransportMode vehicle);
    
    // Random encounters
    void CheckForEncounters(Character& character);
    void ProcessEncounter(Character& character, const RandomEncounter& encounter, const std::string& choice);
    std::vector<RandomEncounter> GetPossibleEncounters(const Character& character) const;
    
    // Schedule management
    void SetDailySchedule(Character& character, int dayOfWeek, const DailySchedule& schedule);
    DailySchedule GetDailySchedule(const Character& character, int dayOfWeek) const;
    void ProcessScheduledActivities(Character& character);
    std::vector<std::string> SuggestActivities(const Character& character) const;
    
    // Time management
    void AdvanceTime(Character& character, float hours);
    int GetCurrentHour(const Character& character) const;
    int GetCurrentDay(const Character& character) const;
    void SetTimeOfDay(Character& character, int hour);
    
    // Location discovery
    void DiscoverLocation(Character& character, LocationType location);
    std::vector<LocationType> GetDiscoveredLocations(const Character& character) const;
    void AddLocationReview(Character& character, LocationType location, float rating, const std::string& review);
    
    // Social aspects
    std::vector<std::string> GetPeopleAtLocation(LocationType location) const;
    void ProcessLocationSocialInteractions(Character& character);
    void InviteSomeoneToLocation(Character& character, const std::string& friendId, LocationType location);
    
    // Economic aspects
    void ProcessLocationCosts(Character& character, const std::string& activity, float duration);
    float GetLocationPopularity(LocationType location) const;
    void UpdateLocationCrowdLevels();
    
    // Safety and events
    void ProcessSafetyEvents(Character& character);
    void HandleEmergencyAtLocation(Character& character, const std::string& emergencyType);
    float GetLocationSafety(LocationType location, int timeOfDay) const;
    
private:
    std::unordered_map<LocationType, Location> cityLocations;
    std::unordered_map<TransportMode, Transportation> transportOptions;
    std::unordered_map<std::string, LocationType> characterLocations;
    std::unordered_map<std::string, std::unordered_map<int, DailySchedule>> characterSchedules;
    std::unordered_map<std::string, std::vector<LocationType>> discoveredLocations;
    std::unordered_map<std::string, TravelPlan> activeTravelPlans;
    std::vector<RandomEncounter> possibleEncounters;
    
    void InitializeAberdeenLocations();
    void InitializeTransportation();
    void InitializeRandomEncounters();
    float CalculateDistance(const Location& loc1, const Location& loc2) const;
    void ProcessTimeBasedEvents(Character& character);
    void UpdateLocationStates();
};
