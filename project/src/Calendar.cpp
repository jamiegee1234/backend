#include "Calendar.h"
#include <sstream>
#include <iomanip>

Calendar::Calendar() : hour(6), minute(0), day(1), month(1), year(2024) {
}

void Calendar::AdvanceTime(int minutes) {
    minute += minutes;
    NormalizeTime();
}

void Calendar::SetTime(int newHour, int newMinute) {
    hour = newHour;
    minute = newMinute;
    NormalizeTime();
}

void Calendar::AdvanceToNextDay() {
    hour = 6;
    minute = 0;
    AdvanceDay();
}

void Calendar::NormalizeTime() {
    while (minute >= 60) {
        minute -= 60;
        hour++;
    }
    
    while (hour >= 24) {
        hour -= 24;
        AdvanceDay();
    }
}

void Calendar::AdvanceDay() {
    day++;
    
    // Simple month handling (30 days per month)
    if (day > 30) {
        day = 1;
        month++;
        
        if (month > 12) {
            month = 1;
            year++;
        }
    }
}

void Calendar::SetDate(int newDay, int newMonth, int newYear) {
    day = newDay;
    month = newMonth;
    year = newYear;
}

std::string Calendar::GetTimeString() const {
    std::ostringstream oss;
    oss << std::setfill('0') << std::setw(2) << hour << ":"
        << std::setfill('0') << std::setw(2) << minute;
    return oss.str();
}

std::string Calendar::GetDateString() const {
    std::ostringstream oss;
    oss << std::setfill('0') << std::setw(2) << day << "/"
        << std::setfill('0') << std::setw(2) << month << "/"
        << year;
    return oss.str();
}
