#pragma once
#include <unordered_map>
#include <string>

class Stats {
public:
    Stats();
    
    void SetStat(const std::string& statName, int value);
    int GetStat(const std::string& statName) const;
    void ModifyStat(const std::string& statName, int change);
    void DisplayStats() const;
    void ClampStats(); // Ensure stats stay within 0-100 range
    
private:
    std::unordered_map<std::string, int> stats;
    void InitializeDefaultStats();
};
