#pragma once
#include <string>
#include <vector>
#include <unordered_map>
#include <memory>
#include "../types/Character.h"

enum class RoomType {
    BEDROOM,
    KITCHEN,
    BATHROOM,
    LIVING_ROOM,
    STUDY,
    GARAGE
};

enum class ObjectType {
    BED,
    TV,
    COMPUTER,
    PHONE,
    FRIDGE,
    STOVE,
    SHOWER,
    TOILET,
    BOOKSHELF,
    EXERCISE_BIKE,
    GAMING_CONSOLE,
    MUSICAL_INSTRUMENT
};

enum class NeedType {
    HUNGER,
    ENERGY,
    HYGIENE,
    FUN,
    SOCIAL,
    COMFORT,
    BLADDER
};

struct Need {
    NeedType type;
    float value = 50.0f; // 0-100 scale
    float decayRate = 1.0f; // How fast it decreases per hour
    float criticalThreshold = 20.0f;
    
    void Update(float deltaTime);
    bool IsCritical() const { return value < criticalThreshold; }
};

struct HomeObject {
    ObjectType type;
    std::string name;
    RoomType location;
    float condition = 100.0f; // Degrades over time
    float interactionCooldown = 0.0f;
    std::unordered_map<NeedType, float> needModifiers;
    std::unordered_map<std::string, float> skillModifiers;
    int purchaseCost = 0;
    int maintenanceCost = 0;
    
    bool CanInteract() const { return interactionCooldown <= 0.0f && condition > 10.0f; }
    void Use(float duration);
};

struct Room {
    RoomType type;
    std::string name;
    std::vector<std::shared_ptr<HomeObject>> objects;
    float cleanliness = 80.0f;
    float temperature = 20.0f; // Celsius
    bool hasElectricity = true;
    bool hasWater = true;
    
    void UpdateCleanliness(float deltaTime);
    std::vector<std::shared_ptr<HomeObject>> GetAvailableObjects() const;
};

struct Household {
    std::string address;
    std::vector<Room> rooms;
    std::vector<std::string> roommates; // Character IDs
    float monthlyRent = 800.0f;
    float monthlyBills = 150.0f;
    float securityDeposit = 1600.0f;
    bool owned = false;
    
    float GetTotalMonthlyCost() const;
    void SplitCosts(int numRoommates, float& personalShare) const;
};

class HomeLifeSystem {
public:
    HomeLifeSystem();
    
    // Core interaction methods
    bool InteractWithObject(Character& character, ObjectType objectType, float duration);
    void UpdateNeeds(Character& character, float deltaTime);
    void ProcessDailyMaintenance(Character& character);
    
    // Room management
    void MoveToRoom(Character& character, RoomType room);
    RoomType GetCurrentRoom(const Character& character) const;
    std::vector<ObjectType> GetAvailableObjects(const Character& character) const;
    
    // Household management
    void PayRent(Character& character);
    void PayBills(Character& character);
    void AddRoommate(Character& character, const std::string& roommateId);
    void RemoveRoommate(Character& character, const std::string& roommateId);
    
    // Home improvement
    bool PurchaseObject(Character& character, ObjectType objectType);
    bool UpgradeHome(Character& character, const std::string& upgradeType);
    void RepairObject(Character& character, ObjectType objectType);
    
    // Emergency situations
    void HandleEmergency(Character& character, const std::string& emergencyType);
    bool CheckCriticalNeeds(const Character& character) const;
    
    // Getters
    const std::unordered_map<NeedType, Need>& GetNeeds(const Character& character) const;
    const Household& GetHousehold(const Character& character) const;
    
private:
    std::unordered_map<std::string, std::unordered_map<NeedType, Need>> characterNeeds;
    std::unordered_map<std::string, Household> characterHomes;
    std::unordered_map<std::string, RoomType> characterCurrentRoom;
    
    void InitializeDefaultHome(const std::string& characterId);
    void InitializeDefaultNeeds(const std::string& characterId);
    void ProcessNeedEffects(Character& character, const std::unordered_map<NeedType, Need>& needs);
    std::shared_ptr<HomeObject> FindObject(const Household& home, ObjectType objectType);
};
