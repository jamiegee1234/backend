#include "ModularUISystem.h"
#include <iostream>
#include <algorithm>
#include <sstream>

// ============================================================================
// BASE UI COMPONENT IMPLEMENTATION
// ============================================================================

void UIComponent::HandleInput(const std::string& input) {
    // Base input handling - can be overridden by derived classes
    std::cout << "Component " << id << " received input: " << input << std::endl;
}

bool UIComponent::IsVisible() const {
    return visible;
}

void UIComponent::SetVisible(bool value) {
    visible = value;
}

// ============================================================================
// CHARACTER DASHBOARD IMPLEMENTATION
// ============================================================================

CharacterDashboard::CharacterDashboard(const std::string& componentId) 
    : UIComponent(componentId, UIComponentType::DASHBOARD) {
}

void CharacterDashboard::HandleInput(const std::string& input) {
    if (input == "show_stats") {
        ShowStats();
    } else if (input == "show_actions") {
        ShowQuickActions();
    } else if (input == "update") {
        UpdateStats();
    }
}

void CharacterDashboard::SetCharacter(const Character& character) {
    currentCharacter = character;
    UpdateStats();
}

void CharacterDashboard::UpdateStats() {
    if (currentCharacter) {
        // Update character statistics for display
        stats["Age"] = std::to_string(currentCharacter->GetAge(2024));
        stats["Health"] = std::to_string(currentCharacter->GetStats().GetStat("health"));
        stats["Energy"] = std::to_string(currentCharacter->GetStats().GetStat("energy"));
        stats["Happiness"] = std::to_string(currentCharacter->GetStats().GetStat("happiness"));
        stats["Money"] = "£" + std::to_string(currentCharacter->GetFinances().GetBalance());
        stats["Fame"] = std::to_string(currentCharacter->GetFame());
    }
}

void CharacterDashboard::ShowQuickActions() {
    std::cout << "🎯 Quick Actions Available:" << std::endl;
    std::cout << "1. Work" << std::endl;
    std::cout << "2. Socialize" << std::endl;
    std::cout << "3. Exercise" << std::endl;
    std::cout << "4. Study" << std::endl;
    std::cout << "5. Rest" << std::endl;
}

void CharacterDashboard::Render() {
    if (!visible) return;
    
    std::cout << "\n=== CHARACTER DASHBOARD ===" << std::endl;
    RenderStatsGrid();
    RenderQuickActions();
    RenderStatusIndicators();
}

void CharacterDashboard::Update() {
    UpdateStats();
}

void CharacterDashboard::RenderStatsGrid() {
    std::cout << "📊 Character Stats:" << std::endl;
    for (const auto& stat : stats) {
        std::cout << "  " << stat.first << ": " << stat.second << std::endl;
    }
}

void CharacterDashboard::RenderQuickActions() {
    std::cout << "\n🎯 Quick Actions:" << std::endl;
    std::cout << "  [W]ork  [S]ocialize  [E]xercise  [T]rain  [R]est" << std::endl;
}

void CharacterDashboard::RenderStatusIndicators() {
    std::cout << "\n📈 Status Indicators:" << std::endl;
    if (currentCharacter) {
        int health = currentCharacter->GetStats().GetStat("health");
        int energy = currentCharacter->GetStats().GetStat("energy");
        
        std::cout << "  Health: ";
        if (health > 80) std::cout << "🟢 Excellent";
        else if (health > 60) std::cout << "🟡 Good";
        else if (health > 40) std::cout << "🟠 Fair";
        else std::cout << "🔴 Poor";
        std::cout << std::endl;
        
        std::cout << "  Energy: ";
        if (energy > 80) std::cout << "🟢 High";
        else if (energy > 60) std::cout << "🟡 Moderate";
        else if (energy > 40) std::cout << "🟠 Low";
        else std::cout << "🔴 Exhausted";
        std::cout << std::endl;
    }
}

// ============================================================================
// MINI MAP IMPLEMENTATION
// ============================================================================

MiniMap::MiniMap(const std::string& componentId) 
    : UIComponent(componentId, UIComponentType::MINI_MAP) {
}

void MiniMap::HandleInput(const std::string& input) {
    if (input == "update_location") {
        UpdateLocationData();
    } else if (input == "show_nearby") {
        ShowNearbyLocations();
    }
}

void MiniMap::SetCurrentLocation(const std::string& location) {
    currentLocation = location;
    UpdateLocationData();
}

void MiniMap::ShowNearbyLocations() {
    std::cout << "🗺️ Nearby Locations:" << std::endl;
    std::cout << "  • Home" << std::endl;
    std::cout << "  • Work" << std::endl;
    std::cout << "  • Gym" << std::endl;
    std::cout << "  • Shopping Center" << std::endl;
    std::cout << "  • Park" << std::endl;
}

void MiniMap::UpdateLocationData() {
    // Update location information
    nearbyLocations = {"Home", "Work", "Gym", "Shopping Center", "Park"};
}

void MiniMap::Render() {
    if (!visible) return;
    
    std::cout << "\n=== MINI MAP ===" << std::endl;
    RenderMap();
    RenderLocationMarkers();
    RenderPathToDestination();
}

void MiniMap::Update() {
    UpdateLocationData();
}

void MiniMap::RenderMap() {
    std::cout << "🗺️ Current Location: " << currentLocation << std::endl;
    std::cout << "    [🏠] [💼] [🏋️] [🛒] [🌳]" << std::endl;
    std::cout << "    Home Work Gym Shop Park" << std::endl;
}

void MiniMap::RenderLocationMarkers() {
    std::cout << "📍 Available Locations:" << std::endl;
    for (const auto& location : nearbyLocations) {
        std::cout << "  • " << location << std::endl;
    }
}

void MiniMap::RenderPathToDestination() {
    if (!destination.empty()) {
        std::cout << "🛣️ Path to " << destination << ": " << estimatedTime << " minutes" << std::endl;
    }
}

// ============================================================================
// NOTIFICATION PANEL IMPLEMENTATION
// ============================================================================

NotificationPanel::NotificationPanel(const std::string& componentId) 
    : UIComponent(componentId, UIComponentType::NOTIFICATION_PANEL) {
}

void NotificationPanel::HandleInput(const std::string& input) {
    if (input == "clear_all") {
        ClearNotifications();
    } else if (input == "mark_read") {
        // Mark specific notification as read
    }
}

void NotificationPanel::AddNotification(const std::string& message, const std::string& type) {
    Notification notification;
    notification.id = "notif_" + std::to_string(notifications.size());
    notification.message = message;
    notification.type = type;
    notification.isRead = false;
    notification.timestamp = std::chrono::steady_clock::now();
    
    notifications.push_back(notification);
}

void NotificationPanel::ClearNotifications() {
    notifications.clear();
}

void NotificationPanel::MarkAsRead(const std::string& notificationId) {
    for (auto& notification : notifications) {
        if (notification.id == notificationId) {
            notification.isRead = true;
            break;
        }
    }
}

void NotificationPanel::Render() {
    if (!visible) return;
    
    std::cout << "\n=== NOTIFICATIONS ===" << std::endl;
    RenderNotificationList();
}

void NotificationPanel::Update() {
    // Remove old notifications (older than 1 hour)
    auto now = std::chrono::steady_clock::now();
    notifications.erase(
        std::remove_if(notifications.begin(), notifications.end(),
            [&now](const Notification& n) {
                auto age = std::chrono::duration_cast<std::chrono::hours>(now - n.timestamp);
                return age.count() > 1;
            }),
        notifications.end()
    );
}

void NotificationPanel::RenderNotificationList() {
    if (notifications.empty()) {
        std::cout << "📭 No notifications" << std::endl;
        return;
    }
    
    for (const auto& notification : notifications) {
        RenderNotificationItem(notification);
    }
}

void NotificationPanel::RenderNotificationItem(const Notification& notification) {
    std::string icon = "📢";
    if (notification.type == "success") icon = "✅";
    else if (notification.type == "warning") icon = "⚠️";
    else if (notification.type == "error") icon = "❌";
    else if (notification.type == "info") icon = "ℹ️";
    
    std::string readStatus = notification.isRead ? "✓" : "●";
    
    std::cout << " " << readStatus << " " << icon << " " << notification.message << std::endl;
}

// ============================================================================
// CHARACTER SHEET IMPLEMENTATION
// ============================================================================

CharacterSheet::CharacterSheet(const std::string& componentId) 
    : UIComponent(componentId, UIComponentType::CHARACTER_SHEET) {
}

void CharacterSheet::HandleInput(const std::string& input) {
    if (input == "show_personality") {
        ShowPersonalityProfile();
    } else if (input == "show_goals") {
        ShowLifeGoals();
    } else if (input == "show_health") {
        ShowMentalHealth();
    }
}

void CharacterSheet::SetCharacter(const Character& character) {
    currentCharacter = character;
}

void CharacterSheet::ShowPersonalityProfile() {
    std::cout << "🧠 Personality Profile:" << std::endl;
    std::cout << "  • Openness: High" << std::endl;
    std::cout << "  • Conscientiousness: Medium" << std::endl;
    std::cout << "  • Extraversion: High" << std::endl;
    std::cout << "  • Agreeableness: Medium" << std::endl;
    std::cout << "  • Neuroticism: Low" << std::endl;
}

void CharacterSheet::ShowLifeGoals() {
    std::cout << "🎯 Life Goals:" << std::endl;
    std::cout << "  • Short-term: Get promoted" << std::endl;
    std::cout << "  • Medium-term: Buy a house" << std::endl;
    std::cout << "  • Long-term: Start a family" << std::endl;
    std::cout << "  • Lifetime: Become famous" << std::endl;
}

void CharacterSheet::ShowMentalHealth() {
    std::cout << "🧘 Mental Health:" << std::endl;
    std::cout << "  • Stress Level: Low" << std::endl;
    std::cout << "  • Anxiety Level: Low" << std::endl;
    std::cout << "  • Self-Esteem: High" << std::endl;
    std::cout << "  • Support Systems: Strong" << std::endl;
}

void CharacterSheet::ShowPhysicalHealth() {
    std::cout << "💪 Physical Health:" << std::endl;
    std::cout << "  • Fitness Level: Good" << std::endl;
    std::cout << "  • Nutrition: Balanced" << std::endl;
    std::cout << "  • Sleep Quality: Excellent" << std::endl;
    std::cout << "  • Medical Conditions: None" << std::endl;
}

void CharacterSheet::Render() {
    if (!visible) return;
    
    std::cout << "\n=== CHARACTER SHEET ===" << std::endl;
    RenderOverview();
    RenderPersonality();
    RenderGoals();
    RenderHealth();
    RenderHistory();
}

void CharacterSheet::Update() {
    // Update character sheet data
}

void CharacterSheet::RenderOverview() {
    if (currentCharacter) {
        std::cout << "👤 " << currentCharacter->GetName() << " (" << currentCharacter->GetGender() << ")" << std::endl;
        std::cout << "🎂 Age: " << currentCharacter->GetAge(2024) << " years old" << std::endl;
        std::cout << "💼 Job: " << currentCharacter->GetCareer().GetJobTitle() << std::endl;
        std::cout << "💰 Money: £" << currentCharacter->GetFinances().GetBalance() << std::endl;
        std::cout << "⭐ Fame: " << currentCharacter->GetFame() << std::endl;
    }
}

void CharacterSheet::RenderPersonality() {
    std::cout << "\n🧠 Personality Traits:" << std::endl;
    std::cout << "  • Ambitious" << std::endl;
    std::cout << "  • Social" << std::endl;
    std::cout << "  • Creative" << std::endl;
    std::cout << "  • Optimistic" << std::endl;
}

void CharacterSheet::RenderGoals() {
    std::cout << "\n🎯 Current Goals:" << std::endl;
    std::cout << "  • Career: Get promoted to Manager" << std::endl;
    std::cout << "  • Financial: Save £50,000" << std::endl;
    std::cout << "  • Social: Find a romantic partner" << std::endl;
    std::cout << "  • Health: Run a marathon" << std::endl;
}

void CharacterSheet::RenderHealth() {
    std::cout << "\n💊 Health Status:" << std::endl;
    std::cout << "  • Physical: Excellent" << std::endl;
    std::cout << "  • Mental: Good" << std::endl;
    std::cout << "  • Energy: High" << std::endl;
    std::cout << "  • Stress: Low" << std::endl;
}

void CharacterSheet::RenderHistory() {
    std::cout << "\n📜 Life History:" << std::endl;
    std::cout << "  • Born in Aberdeen, Scotland" << std::endl;
    std::cout << "  • Graduated from University of Aberdeen" << std::endl;
    std::cout << "  • Started career in IT" << std::endl;
    std::cout << "  • Moved to current apartment" << std::endl;
}

// ============================================================================
// MODULAR UI SYSTEM IMPLEMENTATION
// ============================================================================

ModularUISystem::ModularUISystem() 
    : currentTheme(UITheme::LIGHT)
    , currentLayout(UILayout::DEFAULT) {
}

void ModularUISystem::Initialize() {
    std::cout << "🎨 Initializing Modular UI System..." << std::endl;
    
    // Initialize default components
    RegisterComponent(std::make_shared<CharacterDashboard>("default_dashboard"));
    RegisterComponent(std::make_shared<MiniMap>("default_minimap"));
    RegisterComponent(std::make_shared<NotificationPanel>("default_notifications"));
    
    std::cout << "✅ Modular UI System initialized" << std::endl;
}

void ModularUISystem::SetTheme(UITheme theme) {
    currentTheme = theme;
    ApplyTheme(theme);
}

void ModularUISystem::SetLayout(UILayout layout) {
    currentLayout = layout;
    ApplyLayout(layout);
}

void ModularUISystem::SetCharacter(const Character& character) {
    // Set character in all relevant components
    for (auto& component : components) {
        if (auto dashboard = std::dynamic_pointer_cast<CharacterDashboard>(component.second)) {
            dashboard->SetCharacter(character);
        }
        if (auto sheet = std::dynamic_pointer_cast<CharacterSheet>(component.second)) {
            sheet->SetCharacter(character);
        }
    }
}

void ModularUISystem::RegisterComponent(std::shared_ptr<UIComponent> component) {
    if (component) {
        components[component->id] = component;
        std::cout << "✅ Registered UI component: " << component->id << std::endl;
    }
}

void ModularUISystem::UnregisterComponent(const std::string& componentId) {
    auto it = components.find(componentId);
    if (it != components.end()) {
        components.erase(it);
        std::cout << "🗑️ Unregistered UI component: " << componentId << std::endl;
    }
}

void ModularUISystem::RenderAll() {
    for (auto& component : components) {
        if (component.second->IsVisible()) {
            component.second->Render();
        }
    }
}

void ModularUISystem::RenderComponent(const std::string& componentId) {
    auto it = components.find(componentId);
    if (it != components.end() && it->second->IsVisible()) {
        it->second->Render();
    }
}

void ModularUISystem::UpdateAll() {
    for (auto& component : components) {
        component.second->Update();
    }
}

void ModularUISystem::HandleGlobalInput(const std::string& input) {
    // Handle global UI input
    if (input == "toggle_theme") {
        currentTheme = (currentTheme == UITheme::LIGHT) ? UITheme::DARK : UITheme::LIGHT;
        ApplyTheme(currentTheme);
    } else if (input == "toggle_layout") {
        // Cycle through layouts
        int layoutIndex = static_cast<int>(currentLayout);
        layoutIndex = (layoutIndex + 1) % 3; // Assuming 3 layouts
        currentLayout = static_cast<UILayout>(layoutIndex);
        ApplyLayout(currentLayout);
    }
}

void ModularUISystem::HandleComponentInput(const std::string& componentId, const std::string& input) {
    auto it = components.find(componentId);
    if (it != components.end()) {
        it->second->HandleInput(input);
    }
}

void ModularUISystem::ShowComponent(const std::string& componentId) {
    auto it = components.find(componentId);
    if (it != components.end()) {
        it->second->SetVisible(true);
    }
}

void ModularUISystem::HideComponent(const std::string& componentId) {
    auto it = components.find(componentId);
    if (it != components.end()) {
        it->second->SetVisible(false);
    }
}

void ModularUISystem::ToggleComponent(const std::string& componentId) {
    auto it = components.find(componentId);
    if (it != components.end()) {
        bool currentVisibility = it->second->IsVisible();
        it->second->SetVisible(!currentVisibility);
    }
}

void ModularUISystem::ApplyTheme(UITheme theme) {
    std::cout << "🎨 Applying theme: " << (theme == UITheme::LIGHT ? "Light" : "Dark") << std::endl;
    // Apply theme to all components
}

void ModularUISystem::ApplyLayout(UILayout layout) {
    std::cout << "📐 Applying layout: " << static_cast<int>(layout) << std::endl;
    // Apply layout to all components
}

void ModularUISystem::ValidateComponent(const std::shared_ptr<UIComponent>& component) {
    if (!component) {
        throw std::invalid_argument("Component cannot be null");
    }
    if (component->id.empty()) {
        throw std::invalid_argument("Component ID cannot be empty");
    }
}

void ModularUISystem::LogUIEvent(const std::string& event) {
    std::cout << "📝 UI Event: " << event << std::endl;
}
