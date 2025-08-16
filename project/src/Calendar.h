#pragma once
#include <string>
#include <functional>

class Calendar {
public:
    Calendar();
    
    void AdvanceTime(int minutes);
    void SetTime(int hour, int minute);
    void AdvanceToNextDay();
    
    std::string GetTimeString() const;
    std::string GetDateString() const;
    
    int GetHour() const { return hour; }
    int GetMinute() const { return minute; }
    int GetDay() const { return day; }
    int GetMonth() const { return month; }
    int GetYear() const { return year; }
    
    void SetDate(int newDay, int newMonth, int newYear);
    
private:
    int hour, minute;
    int day, month, year;
    
    void NormalizeTime();
    void AdvanceDay();
};
