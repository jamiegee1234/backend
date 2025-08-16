#include "Finance.h"
#include <iostream>

Finance::Finance() : bankBalance(1000) { // Start with £1000
}

void Finance::Earn(int amount) {
    bankBalance += amount;
    std::cout << "Earned £" << amount << ". New balance: £" << bankBalance << std::endl;
}

void Finance::Spend(int amount) {
    if (CanAfford(amount)) {
        bankBalance -= amount;
        std::cout << "Spent £" << amount << ". New balance: £" << bankBalance << std::endl;
    } else {
        std::cout << "Cannot afford £" << amount << ". Current balance: £" << bankBalance << std::endl;
    }
}

void Finance::DisplayFinances() const {
    std::cout << "Bank Balance: £" << bankBalance << std::endl;
}
