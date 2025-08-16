#pragma once

class Finance {
public:
    Finance();
    
    void Earn(int amount);
    void Spend(int amount);
    void SetBalance(int newBalance) { bankBalance = newBalance; }
    
    int GetBalance() const { return bankBalance; }
    bool CanAfford(int amount) const { return bankBalance >= amount; }
    
    void DisplayFinances() const;
    
private:
    int bankBalance;
};
