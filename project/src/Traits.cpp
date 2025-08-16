#include "Traits.h"
#include <iostream>
#include <algorithm>

Traits::Traits() {
    // Initialize with some random traits
    std::vector<std::string> possibleTraits = {
        "Ambitious", "Creative", "Sociable", "Introverted", 
        "Athletic", "Studious", "Charismatic", "Anxious"
    };
    
    // Add 2-3 random traits
    for (int i = 0; i < 3 && i < static_cast<int>(possibleTraits.size()); ++i) {
        coreTraits.push_back(possibleTraits[i]);
    }
}

void Traits::AddTrait(const std::string& trait) {
    if (!HasTrait(trait)) {
        coreTraits.push_back(trait);
    }
}

void Traits::RemoveTrait(const std::string& trait) {
    auto it = std::find(coreTraits.begin(), coreTraits.end(), trait);
    if (it != coreTraits.end()) {
        coreTraits.erase(it);
    }
}

bool Traits::HasTrait(const std::string& trait) const {
    return std::find(coreTraits.begin(), coreTraits.end(), trait) != coreTraits.end();
}

void Traits::DisplayTraits() const {
    std::cout << "Traits: ";
    for (size_t i = 0; i < coreTraits.size(); ++i) {
        std::cout << coreTraits[i];
        if (i < coreTraits.size() - 1) {
            std::cout << ", ";
        }
    }
    std::cout << std::endl;
}
