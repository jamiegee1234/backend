#pragma once
#include <string>
#include <vector>

class Traits {
public:
    Traits();
    
    void AddTrait(const std::string& trait);
    void RemoveTrait(const std::string& trait);
    bool HasTrait(const std::string& trait) const;
    
    const std::vector<std::string>& GetAllTraits() const { return coreTraits; }
    void DisplayTraits() const;
    
private:
    std::vector<std::string> coreTraits;
};
