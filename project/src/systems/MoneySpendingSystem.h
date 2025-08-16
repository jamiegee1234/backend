#pragma once
#include <string>
#include <vector>
#include <unordered_map>
#include <memory>
#include "../types/Character.h"

enum class ExpenseCategory {
    HOUSING,           // Rent, mortgage, utilities
    FOOD_DRINK,        // Groceries, restaurants, bars
    TRANSPORTATION,    // Car, fuel, public transport
    CLOTHING,          // Fashion, work attire, special outfits
    ENTERTAINMENT,     // Movies, games, events, subscriptions
    HEALTH_FITNESS,    // Gym, medical, supplements
    EDUCATION,         // Courses, books, training
    CAREER_INVESTMENT, // Equipment, networking, professional development
    LUXURY,            // High-end items, status symbols
    EMERGENCY,         // Unexpected expenses
    GIFTS_CHARITY,     // Social spending
    SAVINGS_INVESTMENT // Long-term financial planning
};

enum class PaymentMethod {
    CASH,
    DEBIT_CARD,
    CREDIT_CARD,
    LOAN,
    INSTALLMENT
};

enum class PurchaseImpact {
    STAT_BOOST,        // Increases character stats
    SOCIAL_STATUS,     // Affects reputation and relationships
    CAREER_ADVANCEMENT,// Helps with job performance
    LIFESTYLE_UPGRADE, // Unlocks new activities/locations
    MAINTENANCE_COST,  // Ongoing expenses
    DEPRECIATION       // Loses value over time
};

struct Purchase {
    std::string itemName;
    std::string description;
    ExpenseCategory category;
    int cost;
    PaymentMethod paymentMethod;
    std::string purchaseDate;
    std::string location;
    
    // Effects and impacts
    std::unordered_map<std::string, int> statEffects; // "charisma": +5
    std::unordered_map<std::string, float> skillMultipliers; // "music": 1.2x learning
    std::vector<std::string> unlockedActivities;
    std::vector<std::string> socialEffects; // "impresses_dates", "workplace_respect"
    
    // Ongoing costs
    int monthlyMaintenance = 0;
    float depreciationRate = 0.0f; // % per month
    int currentValue;
    
    // Usage tracking
    int timesUsed = 0;
    float satisfactionRating = 0.0f; // 0-10 scale
    bool stillOwned = true;
    
    void Use();
    void UpdateValue();
    float GetUtilityScore() const; // Cost vs benefit analysis
};

struct Budget {
    std::unordered_map<ExpenseCategory, int> monthlyLimits;
    std::unordered_map<ExpenseCategory, int> currentSpending;
    int totalMonthlyIncome;
    int emergencyFund;
    float savingsRate = 0.2f; // 20% of income
    
    bool CanAfford(ExpenseCategory category, int amount) const;
    void UpdateSpending(ExpenseCategory category, int amount);
    float GetCategoryUtilization(ExpenseCategory category) const;
    std::vector<ExpenseCategory> GetOverspentCategories() const;
};

struct ShoppingLocation {
    std::string name;
    std::string type; // "mall", "boutique", "online", "market"
    std::vector<ExpenseCategory> availableCategories;
    std::unordered_map<std::string, float> priceModifiers; // "luxury": 2.0x, "discount": 0.7x
    float qualityRating = 5.0f; // 1-10 scale
    int travelCost = 0;
    int travelTimeMinutes = 0;
    std::vector<std::string> specialOffers;
    
    bool HasCategory(ExpenseCategory category) const;
    float GetPriceMultiplier(const std::string& itemType) const;
};

struct FinancialGoal {
    std::string name;
    std::string description;
    int targetAmount;
    int currentAmount = 0;
    int monthlyContribution;
    std::string targetDate;
    Priority priority;
    
    float GetProgress() const;
    int GetMonthsRemaining() const;
    bool IsAchievable() const;
};

class MoneySpendingSystem {
public:
    MoneySpendingSystem();
    
    // Purchase management
    bool MakePurchase(Character& character, const std::string& itemName, 
                     ExpenseCategory category, int cost, PaymentMethod method = PaymentMethod::DEBIT_CARD);
    void ProcessPurchaseEffects(Character& character, const Purchase& purchase);
    std::vector<Purchase> GetPurchaseHistory(const Character& character, int days = 30) const;
    
    // Budget management
    void SetBudget(Character& character, const Budget& budget);
    Budget& GetBudget(Character& character);
    void ProcessMonthlyBudgetReset(Character& character);
    std::vector<std::string> GetBudgetWarnings(const Character& character) const;
    void SuggestBudgetAdjustments(Character& character);
    
    // Shopping and locations
    std::vector<ShoppingLocation> GetNearbyShops(const Character& character) const;
    std::vector<std::string> GetAvailableItems(const ShoppingLocation& location, ExpenseCategory category) const;
    void ProcessShoppingTrip(Character& character, const std::string& locationName);
    
    // Smart spending analysis
    void AnalyzeSpendingPatterns(Character& character);
    std::vector<std::string> GetSpendingRecommendations(const Character& character) const;
    float CalculateLifestyleCost(const Character& character) const;
    void ProcessBuyerRemorse(Character& character); // Regret expensive purchases
    
    // Financial goals
    void SetFinancialGoal(Character& character, const FinancialGoal& goal);
    void UpdateGoalProgress(Character& character);
    std::vector<FinancialGoal> GetActiveGoals(const Character& character) const;
    
    // Credit and debt management
    void ApplyForCreditCard(Character& character, int creditLimit);
    void ProcessCreditCardPayment(Character& character, int amount);
    void ProcessLoanApplication(Character& character, int amount, const std::string& purpose);
    float GetCreditScore(const Character& character) const;
    
    // Investment and savings
    void OpenSavingsAccount(Character& character, float interestRate);
    void MakeInvestment(Character& character, const std::string& investmentType, int amount);
    void ProcessInvestmentReturns(Character& character);
    
    // Social spending
    void ProcessSocialSpending(Character& character, const std::string& socialEvent);
    void SplitBill(Character& character, const std::vector<std::string>& participants, int totalCost);
    void ProcessGiftGiving(Character& character, const std::string& recipient, int amount);
    
    // Career-related spending
    void ProcessCareerInvestment(Character& character, const std::string& investmentType, int cost);
    void CalculateCareerROI(Character& character); // Return on investment for career spending
    
    // Emergency and unexpected costs
    void ProcessEmergencyExpense(Character& character, const std::string& emergency, int cost);
    void ProcessInsuranceClaim(Character& character, const std::string& claimType, int amount);
    
    // Lifestyle and status
    void UpdateLifestyleLevel(Character& character);
    std::string GetLifestyleCategory(const Character& character) const; // "budget", "comfortable", "luxury"
    void ProcessStatusSymbolEffects(Character& character);
    
    // Monthly processing
    void ProcessMonthlyExpenses(Character& character);
    void ProcessSubscriptions(Character& character);
    void ProcessDepreciation(Character& character);
    void GenerateMonthlyReport(Character& character);
    
private:
    std::unordered_map<std::string, std::vector<Purchase>> characterPurchases;
    std::unordered_map<std::string, Budget> characterBudgets;
    std::unordered_map<std::string, std::vector<FinancialGoal>> characterGoals;
    std::unordered_map<std::string, float> characterCreditScores;
    std::vector<ShoppingLocation> shoppingLocations;
    
    void InitializeShoppingLocations();
    void InitializeItemCatalog();
    void ProcessPurchaseConsequences(Character& character, const Purchase& purchase);
    void UpdateSocialStatus(Character& character, const Purchase& purchase);
    bool CheckAffordability(const Character& character, int cost, PaymentMethod method);
};

// Item catalog and templates
namespace ItemCatalog {
    struct ItemTemplate {
        std::string name;
        ExpenseCategory category;
        int basePrice;
        std::unordered_map<std::string, int> statEffects;
        std::vector<std::string> socialEffects;
        int maintenanceCost;
        float depreciationRate;
    };
    
    std::vector<ItemTemplate> GetClothingItems();
    std::vector<ItemTemplate> GetElectronicsItems();
    std::vector<ItemTemplate> GetVehicleItems();
    std::vector<ItemTemplate> GetHomeItems();
    std::vector<ItemTemplate> GetCareerItems(const std::string& careerType);
    std::vector<ItemTemplate> GetLuxuryItems();
}
