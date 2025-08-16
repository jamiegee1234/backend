#include "WriterCareer.h"
#include <iostream>
#include <cstdlib>
#include <ctime>

WriterCareer::WriterCareer() : writingSkill(15), researchSkill(10), fame(0), fans(0) {
    std::srand(static_cast<unsigned>(std::time(nullptr)));
    InitializeGenre();
}

void WriterCareer::InitializeGenre() {
    preferredGenre = static_cast<WritingGenre>(std::rand() % 6);
    std::cout << "Your preferred writing genre is: " << GetGenreName(preferredGenre) << std::endl;
}

std::string WriterCareer::GetGenreName(WritingGenre genre) const {
    switch (genre) {
        case WritingGenre::FICTION: return "Fiction";
        case WritingGenre::NON_FICTION: return "Non-Fiction";
        case WritingGenre::JOURNALISM: return "Journalism";
        case WritingGenre::POETRY: return "Poetry";
        case WritingGenre::SCREENPLAY: return "Screenplay";
        case WritingGenre::TECHNICAL: return "Technical Writing";
        default: return "Unknown";
    }
}

void WriterCareer::Research() {
    std::cout << "\nConducting research for your next piece..." << std::endl;
    
    researchSkill += 6;
    writingSkill += 2;
    
    std::vector<std::string> topics = {
        "Historical events", "Scientific discoveries", "Cultural trends",
        "Social issues", "Technology advances", "Human psychology"
    };
    
    std::string topic = topics[std::rand() % topics.size()];
    std::cout << "Researching: " << topic << std::endl;
    std::cout << "Research skill: " << researchSkill << std::endl;
    std::cout << "Writing skill: " << writingSkill << std::endl;
    
    // Add to current projects
    currentProjects.push_back("Research on " + topic);
}

void WriterCareer::Write() {
    std::cout << "\nWriting session in progress..." << std::endl;
    
    writingSkill += 8;
    
    int wordsWritten = 500 + (writingSkill * 10) + (std::rand() % 1000);
    int quality = std::min(100, writingSkill + researchSkill / 2 + (std::rand() % 20 - 10));
    
    std::cout << "Words written: " << wordsWritten << std::endl;
    std::cout << "Writing quality: " << quality << "/100" << std::endl;
    
    if (quality >= 80) {
        std::cout << "Excellent writing session! You're in the zone!" << std::endl;
        fame += 5;
    } else if (quality >= 60) {
        std::cout << "Good progress on your writing." << std::endl;
    } else {
        std::cout << "Struggling with writer's block today." << std::endl;
    }
    
    std::cout << "Writing skill: " << writingSkill << std::endl;
}

void WriterCareer::Submit() {
    if (writingSkill < 30) {
        std::cout << "Your writing needs more work before submission!" << std::endl;
        return;
    }
    
    std::cout << "\nSubmitting your work for publication..." << std::endl;
    
    Publication newPub;
    newPub.title = GenerateTitle();
    newPub.genre = preferredGenre;
    newPub.wordCount = 1000 + (writingSkill * 50);
    newPub.quality = std::min(100, writingSkill + researchSkill / 2);
    newPub.earnings = newPub.quality * 20;
    
    publications.push_back(newPub);
    
    std::cout << "Published: " << newPub.title << std::endl;
    std::cout << "Genre: " << GetGenreName(newPub.genre) << std::endl;
    std::cout << "Word count: " << newPub.wordCount << std::endl;
    std::cout << "Quality: " << newPub.quality << "/100" << std::endl;
    std::cout << "Earnings: £" << newPub.earnings << std::endl;
    
    if (newPub.quality >= 85) {
        fame += 30;
        fans += 200;
        std::cout << "Critical acclaim! Your work is being praised!" << std::endl;
    } else if (newPub.quality >= 65) {
        fame += 15;
        fans += 100;
        std::cout << "Positive reception from readers!" << std::endl;
    } else {
        fame += 5;
        fans += 30;
        std::cout << "Mixed reviews, but you're building an audience." << std::endl;
    }
    
    std::cout << "Current fame: " << fame << " | Current fans: " << fans << std::endl;
}

void WriterCareer::AttendEvent() {
    std::vector<std::string> events = {
        "Literary festival", "Book signing", "Writing workshop",
        "Author interview", "Poetry reading", "Writers' conference"
    };
    
    std::string event = events[std::rand() % events.size()];
    std::cout << "\nAttending: " << event << std::endl;
    
    writingSkill += 3;
    fame += 8;
    fans += 50;
    
    if (event.find("workshop") != std::string::npos || event.find("conference") != std::string::npos) {
        researchSkill += 5;
        std::cout << "Learned new techniques and made valuable connections!" << std::endl;
    } else if (event.find("signing") != std::string::npos || event.find("reading") != std::string::npos) {
        fans += 100;
        std::cout << "Great interaction with your readers!" << std::endl;
    }
    
    std::cout << "Writing skill: " << writingSkill << std::endl;
    std::cout << "Current fame: " << fame << " | Current fans: " << fans << std::endl;
}

void WriterCareer::TriggerEvent() {
    std::vector<std::string> events = {
        "Your article went viral online!",
        "Won a local writing competition!",
        "Featured in literary magazine!",
        "Invited to judge writing contest!",
        "Your book got a rave review!",
        "Offered a writing residency!",
        "Interviewed by major publication!"
    };
    
    std::string event = events[std::rand() % events.size()];
    std::cout << "\nWriting Career Event: " << event << std::endl;
    
    if (event.find("viral") != std::string::npos) {
        fame += 50;
        fans += 500;
        std::cout << "Massive online exposure!" << std::endl;
    } else if (event.find("competition") != std::string::npos || event.find("rave review") != std::string::npos) {
        fame += 35;
        fans += 250;
        writingSkill += 5;
        std::cout << "Recognition for your talent!" << std::endl;
    } else if (event.find("residency") != std::string::npos) {
        writingSkill += 10;
        researchSkill += 8;
        fame += 25;
        std::cout << "Valuable opportunity for growth!" << std::endl;
    } else {
        fame += 20;
        fans += 150;
        std::cout << "Positive career development!" << std::endl;
    }
    
    std::cout << "Current fame: " << fame << " | Current fans: " << fans << std::endl;
}

std::string WriterCareer::GenerateTitle() {
    std::vector<std::string> adjectives = {"Silent", "Hidden", "Lost", "Forgotten", "Ancient", "Modern", "Dark", "Bright"};
    std::vector<std::string> nouns = {"Journey", "Mystery", "Story", "Truth", "Dream", "Reality", "Path", "Destiny"};
    
    std::string adj = adjectives[std::rand() % adjectives.size()];
    std::string noun = nouns[std::rand() % nouns.size()];
    
    return "The " + adj + " " + noun;
}
