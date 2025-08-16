#include "SingerCareer.h"
#include <iostream>
#include <cstdlib>
#include <ctime>

SingerCareer::SingerCareer() : vocalSkill(15), songwritingSkill(10), fame(0), fans(0) {
    std::srand(static_cast<unsigned>(std::time(nullptr)));
    InitializeGenres();
}

void SingerCareer::InitializeGenres() {
    genres = {"Pop", "Rock", "Folk", "Electronic", "R&B", "Country", "Jazz", "Indie"};
}

void SingerCareer::Train() {
    vocalSkill += 7;
    std::cout << "You practiced vocal exercises and improved your singing technique." << std::endl;
    std::cout << "Vocal skill increased to: " << vocalSkill << std::endl;
    
    if (std::rand() % 3 == 0) {
        songwritingSkill += 3;
        std::cout << "You also worked on songwriting skills: " << songwritingSkill << std::endl;
    }
}

void SingerCareer::WriteSong() {
    std::string title = GenerateSongTitle();
    std::string genre = genres[std::rand() % genres.size()];
    
    int songQuality = std::min(100, songwritingSkill + vocalSkill / 2 + (std::rand() % 20 - 10));
    
    Song newSong;
    newSong.title = title;
    newSong.genre = genre;
    newSong.popularity = songQuality;
    newSong.royalties = songQuality * 10;
    
    songs.push_back(newSong);
    songwritingSkill += 2;
    
    std::cout << "\nYou wrote a new song!" << std::endl;
    std::cout << "Title: " << title << std::endl;
    std::cout << "Genre: " << genre << std::endl;
    std::cout << "Quality: " << songQuality << "/100" << std::endl;
    
    if (songQuality >= 80) {
        std::cout << "This could be a hit!" << std::endl;
        fame += 10;
        fans += 50;
    }
}

void SingerCareer::Perform() {
    if (songs.empty()) {
        std::cout << "You need to write some songs before performing!" << std::endl;
        return;
    }
    
    std::cout << "\nPerforming at a local venue..." << std::endl;
    
    int performanceQuality = std::min(100, vocalSkill + (std::rand() % 30 - 15));
    
    if (performanceQuality >= 85) {
        std::cout << "Amazing performance! The crowd went wild!" << std::endl;
        fame += 20;
        fans += 100;
    } else if (performanceQuality >= 65) {
        std::cout << "Great performance! The audience loved it." << std::endl;
        fame += 12;
        fans += 60;
    } else if (performanceQuality >= 45) {
        std::cout << "Decent performance. Some room for improvement." << std::endl;
        fame += 5;
        fans += 25;
    } else {
        std::cout << "Rough performance. Keep practicing!" << std::endl;
        fame += 1;
        fans += 5;
    }
    
    vocalSkill += 1; // Performing improves skill
    std::cout << "Performance quality: " << performanceQuality << "/100" << std::endl;
    std::cout << "Current fame: " << fame << " | Current fans: " << fans << std::endl;
}

void SingerCareer::RecordAlbum() {
    if (songs.size() < 3) {
        std::cout << "You need at least 3 songs to record an album!" << std::endl;
        return;
    }
    
    std::cout << "\nRecording your debut album..." << std::endl;
    
    int albumQuality = 0;
    for (const auto& song : songs) {
        albumQuality += song.popularity;
    }
    albumQuality /= songs.size();
    
    int albumSuccess = std::min(100, albumQuality + vocalSkill / 2);
    
    if (albumSuccess >= 80) {
        std::cout << "Your album is a massive hit! Chart-topping success!" << std::endl;
        fame += 100;
        fans += 1000;
    } else if (albumSuccess >= 60) {
        std::cout << "Your album received positive reviews and good sales." << std::endl;
        fame += 50;
        fans += 500;
    } else {
        std::cout << "Your album had modest success. Keep working!" << std::endl;
        fame += 20;
        fans += 200;
    }
    
    std::cout << "Album quality: " << albumSuccess << "/100" << std::endl;
    std::cout << "Current fame: " << fame << " | Current fans: " << fans << std::endl;
}

void SingerCareer::TriggerEvent() {
    std::vector<std::string> events = {
        "Your song went viral on social media!",
        "Collaborated with a famous artist!",
        "Won a local music award!",
        "Performed at a major music festival!",
        "Your music video got millions of views!",
        "Signed with a record label!",
        "Featured on a popular playlist!"
    };
    
    std::string event = events[std::rand() % events.size()];
    std::cout << "\nMusic Career Event: " << event << std::endl;
    
    if (event.find("viral") != std::string::npos) {
        fame += 50;
        fans += 500;
        std::cout << "Massive boost to fame and fan base!" << std::endl;
    } else if (event.find("award") != std::string::npos) {
        fame += 30;
        fans += 200;
        std::cout << "Recognition in the industry!" << std::endl;
    } else if (event.find("festival") != std::string::npos) {
        fame += 25;
        fans += 300;
        std::cout << "Great exposure from the festival!" << std::endl;
    } else {
        fame += 15;
        fans += 100;
        std::cout << "Positive career development!" << std::endl;
    }
    
    std::cout << "Current fame: " << fame << " | Current fans: " << fans << std::endl;
}

std::string SingerCareer::GenerateSongTitle() {
    std::vector<std::string> words1 = {"Dancing", "Singing", "Flying", "Running", "Dreaming", "Falling", "Rising", "Burning"};
    std::vector<std::string> words2 = {"Stars", "Hearts", "Dreams", "Nights", "Days", "Love", "Hope", "Fire"};
    
    std::string word1 = words1[std::rand() % words1.size()];
    std::string word2 = words2[std::rand() % words2.size()];
    
    return word1 + " " + word2;
}
