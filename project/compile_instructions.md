# Aberdeen Life - Compilation Instructions

## Quick Start

### Linux (Ubuntu/Debian)
\`\`\`bash
# Install dependencies
sudo apt-get update
sudo apt-get install build-essential cmake libcurl4-openssl-dev pkg-config

# Clone and build
git clone <repository-url>
cd aberdeen-life
mkdir build && cd build
cmake ..
make -j$(nproc)

# Run the game
./AberdeenLife
\`\`\`

### macOS
\`\`\`bash
# Install dependencies (requires Homebrew)
brew install cmake curl pkg-config

# Build
mkdir build && cd build
cmake ..
make -j$(sysctl -n hw.ncpu)

# Run
./AberdeenLife
\`\`\`

### Windows (Visual Studio)
\`\`\`bash
# Install vcpkg first
git clone https://github.com/Microsoft/vcpkg.git
cd vcpkg
./bootstrap-vcpkg.bat
./vcpkg integrate install

# Install dependencies
./vcpkg install curl:x64-windows

# Build project
mkdir build && cd build
cmake .. -DCMAKE_TOOLCHAIN_FILE=[vcpkg root]/scripts/buildsystems/vcpkg.cmake
cmake --build . --config Release

# Run
./Release/AberdeenLife.exe
\`\`\`

## Detailed Build Process

### 1. Prerequisites

**Required:**
- C++17 compatible compiler
- CMake 3.16+
- libcurl (for HTTP requests)
- pkg-config (Linux/macOS)

**Optional:**
- Supabase account (for cloud saves)
- Git (for version control)

### 2. Dependency Installation

#### Ubuntu/Debian
\`\`\`bash
sudo apt-get install \
    build-essential \
    cmake \
    libcurl4-openssl-dev \
    pkg-config \
    git
\`\`\`

#### CentOS/RHEL/Fedora
\`\`\`bash
# CentOS/RHEL
sudo yum install gcc-c++ cmake libcurl-devel pkgconfig git

# Fedora
sudo dnf install gcc-c++ cmake libcurl-devel pkgconfig git
\`\`\`

#### macOS
\`\`\`bash
# Using Homebrew
brew install cmake curl pkg-config

# Using MacPorts
sudo port install cmake curl pkgconfig
\`\`\`

#### Windows
\`\`\`bash
# Using vcpkg (recommended)
vcpkg install curl

# Or using Conan
conan install curl/7.80.0@
\`\`\`

### 3. Build Configuration

#### Standard Build
\`\`\`bash
mkdir build
cd build
cmake ..
make
\`\`\`

#### Debug Build
\`\`\`bash
mkdir build-debug
cd build-debug
cmake -DCMAKE_BUILD_TYPE=Debug ..
make
\`\`\`

#### Release Build
\`\`\`bash
mkdir build-release
cd build-release
cmake -DCMAKE_BUILD_TYPE=Release ..
make
\`\`\`

#### Windows with Visual Studio
\`\`\`bash
mkdir build
cd build
cmake .. -G "Visual Studio 16 2019" -A x64
cmake --build . --config Release
\`\`\`

### 4. Troubleshooting

#### libcurl not found
\`\`\`bash
# Linux: Install development package
sudo apt-get install libcurl4-openssl-dev

# macOS: Ensure curl is in PATH
export PKG_CONFIG_PATH="/usr/local/lib/pkgconfig:$PKG_CONFIG_PATH"

# Windows: Use vcpkg
vcpkg install curl:x64-windows
\`\`\`

#### CMake version too old
\`\`\`bash
# Ubuntu: Add Kitware repository for latest CMake
wget -O - https://apt.kitware.com/keys/kitware-archive-latest.asc 2>/dev/null | gpg --dearmor - | sudo tee /etc/apt/trusted.gpg.d/kitware.gpg >/dev/null
sudo apt-add-repository 'deb https://apt.kitware.com/ubuntu/ focal main'
sudo apt update
sudo apt install cmake
\`\`\`

#### Compiler not found
\`\`\`bash
# Specify compiler explicitly
cmake -DCMAKE_CXX_COMPILER=g++-9 ..

# Or use environment variables
export CXX=g++-9
export CC=gcc-9
cmake ..
\`\`\`

### 5. Cross-Platform Notes

#### Linux
- Uses system package manager for dependencies
- Standard GNU toolchain
- pkg-config for library detection

#### macOS
- Homebrew recommended for dependencies
- Xcode command line tools required
- May need to set PKG_CONFIG_PATH

#### Windows
- vcpkg recommended for C++ dependencies
- Visual Studio 2017+ or MinGW-w64
- May need to specify toolchain file

### 6. IDE Setup

#### Visual Studio Code
\`\`\`json
// .vscode/settings.json
{
    "cmake.configureArgs": [
        "-DCMAKE_BUILD_TYPE=Debug"
    ],
    "cmake.buildDirectory": "${workspaceFolder}/build"
}
\`\`\`

#### CLion
- Open CMakeLists.txt as project
- Configure toolchain in Settings
- Set build directory to `build/`

#### Visual Studio
\`\`\`bash
# Generate VS solution
cmake .. -G "Visual Studio 16 2019"
# Open AberdeenLife.sln
\`\`\`

### 7. Testing Build

\`\`\`bash
# Run basic functionality test
./AberdeenLife

# Should display main menu:
# === WELCOME TO ABERDEEN LIFE ===
# A Life Simulation Game
# ===============================
# 
# === MAIN MENU ===
# 1. New Game
# 2. Load Game
# 3. Settings
# 4. Exit
\`\`\`

### 8. Performance Optimization

#### Release Build Flags
\`\`\`bash
cmake -DCMAKE_BUILD_TYPE=Release \
      -DCMAKE_CXX_FLAGS="-O3 -march=native" \
      ..
\`\`\`

#### Link Time Optimization
\`\`\`bash
cmake -DCMAKE_BUILD_TYPE=Release \
      -DCMAKE_INTERPROCEDURAL_OPTIMIZATION=ON \
      ..
\`\`\`

### 9. Static Linking (Optional)

For portable executables:
\`\`\`bash
cmake -DCMAKE_EXE_LINKER_FLAGS="-static-libgcc -static-libstdc++" ..
\`\`\`

### 10. Clean Build

\`\`\`bash
# Remove build directory
rm -rf build/

# Or use CMake
cmake --build build --target clean
\`\`\`

## Common Issues and Solutions

1. **"curl/curl.h not found"**
   - Install libcurl development package
   - Check PKG_CONFIG_PATH on macOS

2. **"CMake version 3.16 required"**
   - Update CMake from official website
   - Use package manager to get latest version

3. **Linker errors on Windows**
   - Ensure vcpkg integration is active
   - Specify correct toolchain file

4. **Permission denied on Linux**
   - Check file permissions
   - Don't run as root unless necessary

5. **Build succeeds but executable crashes**
   - Check library paths (LD_LIBRARY_PATH)
   - Verify all dependencies are installed
   - Run in debugger for more information

For additional help, check the project's GitHub issues or create a new issue with your build output.
