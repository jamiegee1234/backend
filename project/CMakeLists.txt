cmake_minimum_required(VERSION 3.16)
project(AberdeenLife)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# Find required packages
find_package(PkgConfig REQUIRED)
pkg_check_modules(CURL REQUIRED libcurl)

# Include directories
include_directories(${CURL_INCLUDE_DIRS})

# Source files
set(SOURCES
    src/main.cpp
    src/Character.cpp
    src/Stats.cpp
    src/Traits.cpp
    src/Education.cpp
    src/Career.cpp
    src/Finance.cpp
    src/RelationshipManager.cpp
    src/Calendar.cpp
    src/DailyPlanner.cpp
    src/Database.cpp
    src/MenuSystem.cpp
    src/GameEngine.cpp
    src/careers/ActorCareer.cpp
    src/careers/SingerCareer.cpp
    src/careers/SportsCareer.cpp
    src/careers/WriterCareer.cpp
)

# Create executable
add_executable(${PROJECT_NAME} ${SOURCES})

# Link libraries
target_link_libraries(${PROJECT_NAME} ${CURL_LIBRARIES})
target_compile_options(${PROJECT_NAME} PRIVATE ${CURL_CFLAGS_OTHER})

# Compiler flags
target_compile_options(${PROJECT_NAME} PRIVATE -Wall -Wextra -O2)
