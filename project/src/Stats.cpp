#include "Stats.h"
#include <iostream>
#include <algorithm>

Stats::Stats() {
    InitializeDefaultStats();
}

void Stats::InitializeDefaultStats() {
    stats["intelligence"] = 50;
    stats["charisma"] = 50;
    stats["fitness"] = 50;
    stats["creativity"] = 50;
    stats["health"] = 100;
    stats["energy"] = 100;
    stats["happiness"] = 50;
    stats["hygiene"] = 100;
    stats["hunger"] = 100;
}

void Stats::SetStat(const std::string& statName, int value) {
    stats[statName] = std::clamp(value, 0, 100);
}

int Stats::GetStat(const std::string& statName) const {
    auto it = stats.find(statName);
    return (it != stats.end()) ? it->second : 0;
}

void Stats::ModifyStat(const std::string& statName, int change) {
    if (stats.find(statName) != stats.end()) {
        stats[statName] = std::clamp(stats[statName] + change, 0, 100);
    }
}

void Stats::ClampStats() {
    for (auto& [name, value] : stats) {
        value = std::clamp(value, 0, 100);
    }
}

void Stats::DisplayStats() const {
    for (const auto& [name, value] : stats) {
        std::cout << name << ": " << value << std::endl;
    }
}
