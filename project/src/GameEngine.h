#pragma once
#include <memory>

class MenuSystem;

class GameEngine {
public:
    GameEngine();
    ~GameEngine();
    
    void Initialize();
    void Run();
    void Shutdown();
    
private:
    std::unique_ptr<MenuSystem> menuSystem;
    bool isRunning;
};
