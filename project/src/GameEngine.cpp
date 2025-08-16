#include "GameEngine.h"
#include "MenuSystem.h"
#include <iostream>

GameEngine::GameEngine() : isRunning(false) {
}

GameEngine::~GameEngine() {
    Shutdown();
}

void GameEngine::Initialize() {
    std::cout << "Initializing Aberdeen Life Game Engine..." << std::endl;
    
    menuSystem = std::make_unique<MenuSystem>();
    isRunning = true;
    
    std::cout << "Game Engine initialized successfully!" << std::endl;
}

void GameEngine::Run() {
    if (!isRunning) {
        std::cerr << "Game Engine not initialized!" << std::endl;
        return;
    }
    
    menuSystem->Run();
}

void GameEngine::Shutdown() {
    if (isRunning) {
        std::cout << "Shutting down Aberdeen Life Game Engine..." << std::endl;
        menuSystem.reset();
        isRunning = false;
        std::cout << "Game Engine shut down successfully!" << std::endl;
    }
}
