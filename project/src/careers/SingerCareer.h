#pragma once
#include <string>
#include <vector>

struct Song {
    std::string title;
    std::string genre;
    int popularity;
    int royalties;
};

class SingerCareer {
public:
    SingerCareer();
    
    void Train();
    void WriteSong();
    void Perform();
    void RecordAlbum();
    void TriggerEvent();
    
    int GetSkill() const { return vocalSkill; }
    int GetFame() const { return fame; }
    int GetFans() const { return fans; }
    
    const std::vector<Song>& GetSongs() const { return songs; }
    
private:
    int vocalSkill;
    int songwritingSkill;
    int fame;
    int fans;
    std::vector<Song> songs;
    
    std::vector<std::string> genres;
    void InitializeGenres();
    std::string GenerateSongTitle();
};
