#pragma once
#include <string>
#include <vector>

enum class WritingGenre {
    FICTION,
    NON_FICTION,
    JOURNALISM,
    POETRY,
    SCREENPLAY,
    TECHNICAL
};

struct Publication {
    std::string title;
    WritingGenre genre;
    int wordCount;
    int quality;
    int earnings;
};

class WriterCareer {
public:
    WriterCareer();
    
    void Research();
    void Write();
    void Submit();
    void AttendEvent();
    void TriggerEvent();
    
    int GetSkill() const { return writingSkill; }
    int GetFame() const { return fame; }
    int GetFans() const { return fans; }
    
    const std::vector<Publication>& GetPublications() const { return publications; }
    
private:
    int writingSkill;
    int researchSkill;
    int fame;
    int fans;
    WritingGenre preferredGenre;
    
    std::vector<Publication> publications;
    std::vector<std::string> currentProjects;
    
    void InitializeGenre();
    std::string GetGenreName(WritingGenre genre) const;
    std::string GenerateTitle();
};
