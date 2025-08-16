#include "LegalSystem.h"
#include <iostream>
#include <random>
#include <algorithm>
#include <sstream>
#include <iomanip>

// ============================================================================
// LEGAL SYSTEM IMPLEMENTATION
// ============================================================================

LegalSystem::LegalSystem() : isInitialized(false) {
}

LegalSystem::~LegalSystem() {
}

void LegalSystem::Initialize() {
    std::cout << "⚖️ Initializing Aberdeen Legal System..." << std::endl;
    
    InitializePoliceForce();
    InitializeCourtSystem();
    InitializePrisons();
    LoadLegalRecords();
    
    isInitialized = true;
    std::cout << "✅ Legal System initialized successfully!" << std::endl;
}

void LegalSystem::InitializePoliceForce() {
    std::cout << "👮 Initializing Police Force..." << std::endl;
    
    // Add default police officers
    policeOfficers.push_back({
        "officer_001", "PC Sarah Mitchell", PoliceRank::CONSTABLE, "Traffic Division",
        {"traffic", "patrol"}, 5, {}, {}, 85.0f, true, "City Center Patrol"
    });
    
    policeOfficers.push_back({
        "officer_002", "Sgt. James Wilson", PoliceRank::SERGEANT, "Criminal Investigation",
        {"homicide", "assault"}, 12, {"case_001", "case_002"}, {"arrest_001"}, 92.0f, true, "Major Crimes Unit"
    });
    
    policeOfficers.push_back({
        "officer_003", "Insp. Emma Thompson", PoliceRank::INSPECTOR, "Narcotics Division",
        {"drugs", "organized_crime"}, 15, {"case_003", "case_004"}, {"arrest_002", "arrest_003"}, 88.0f, true, "Drug Enforcement"
    });
    
    std::cout << "✅ Police Force initialized with " << policeOfficers.size() << " officers" << std::endl;
}

void LegalSystem::InitializeCourtSystem() {
    std::cout << "🏛️ Initializing Court System..." << std::endl;
    
    // Add default judges
    judges.push_back({
        "judge_001", "Hon. Lord Robertson", CourtType::HIGH_COURT, 8,
        {"case_001", "case_002"}, "fair", true
    });
    
    judges.push_back({
        "judge_002", "Hon. Lady MacLeod", CourtType::SHERIFF_COURT, 5,
        {"case_003"}, "lenient", true
    });
    
    // Add default lawyers
    lawyers.push_back({
        "lawyer_001", "Robert Campbell", "criminal", {"case_001", "case_002"},
        75, 150.0f, "Campbell & Associates", {"client_001", "client_002"}, true
    });
    
    lawyers.push_back({
        "lawyer_002", "Fiona MacDonald", "civil", {"case_003"},
        82, 200.0f, "MacDonald Legal", {"client_003"}, true
    });
    
    std::cout << "✅ Court System initialized with " << judges.size() << " judges and " << lawyers.size() << " lawyers" << std::endl;
}

void LegalSystem::InitializePrisons() {
    std::cout << "🔒 Initializing Correctional System..." << std::endl;
    
    prisons.push_back({
        "prison_001", "Aberdeen Correctional Facility", "Aberdeen", 500, 320,
        {"inmate_001", "inmate_002"}, "medium", {"education", "rehabilitation", "work"}
    });
    
    prisons.push_back({
        "prison_002", "Grampian Maximum Security", "Grampian", 200, 180,
        {"inmate_003"}, "maximum", {"rehabilitation"}
    });
    
    std::cout << "✅ Correctional System initialized with " << prisons.size() << " facilities" << std::endl;
}

void LegalSystem::LoadLegalRecords() {
    std::cout << "📋 Loading Legal Records..." << std::endl;
    // In a real implementation, this would load from database
    std::cout << "✅ Legal Records loaded" << std::endl;
}

// ============================================================================
// POLICE SYSTEM IMPLEMENTATION
// ============================================================================

void LegalSystem::ReportCrime(const Crime& crime) {
    reportedCrimes.push_back(crime);
    std::cout << "🚨 Crime reported: " << crime.description << " at " << crime.location << std::endl;
    
    // Automatically assign an available officer
    auto availableOfficers = GetAvailableOfficers();
    if (!availableOfficers.empty()) {
        std::string officerId = availableOfficers[0].id;
        InvestigateCrime(crime.id, officerId);
    }
}

void LegalSystem::InvestigateCrime(const std::string& crimeId, const std::string& officerId) {
    auto it = std::find_if(reportedCrimes.begin(), reportedCrimes.end(),
                          [&crimeId](const Crime& c) { return c.id == crimeId; });
    
    if (it != reportedCrimes.end()) {
        std::cout << "🔍 Officer " << officerId << " investigating crime: " << it->description << std::endl;
        
        // Simulate investigation process
        if (it->severityLevel > 5) {
            std::cout << "⚠️ High-priority investigation initiated" << std::endl;
        }
    }
}

void LegalSystem::SolveCrime(const std::string& crimeId, const std::string& perpetratorId) {
    auto it = std::find_if(reportedCrimes.begin(), reportedCrimes.end(),
                          [&crimeId](const Crime& c) { return c.id == crimeId; });
    
    if (it != reportedCrimes.end()) {
        it->isSolved = true;
        it->perpetratorId = perpetratorId;
        std::cout << "✅ Crime solved! Perpetrator: " << perpetratorId << std::endl;
        
        // Update officer's solved cases
        for (auto& officer : policeOfficers) {
            if (officer.id == perpetratorId) {
                officer.solvedCases.push_back(crimeId);
                break;
            }
        }
    }
}

void LegalSystem::MakeArrest(const Arrest& arrest) {
    arrests.push_back(arrest);
    std::cout << "🚔 Arrest made: " << arrest.suspectId << " for " << arrest.crimeId << std::endl;
    
    // Update legal record
    UpdateLegalStatus(arrest.suspectId, LegalStatus::ARRESTED);
    
    // Update arresting officer's record
    for (auto& officer : policeOfficers) {
        if (officer.id == arrest.arrestingOfficerId) {
            officer.arrests.push_back(arrest.id);
            break;
        }
    }
}

void LegalSystem::ProcessArrest(const std::string& arrestId) {
    auto it = std::find_if(arrests.begin(), arrests.end(),
                          [&arrestId](const Arrest& a) { return a.id == arrestId; });
    
    if (it != arrests.end()) {
        std::cout << "📋 Processing arrest: " << arrestId << std::endl;
        
        // Determine if bail should be set
        if (it->charges.size() > 1 || it->wasArmed) {
            it->bailAmount = "£5000";
            std::cout << "💰 Bail set at " << it->bailAmount << std::endl;
        } else {
            it->bailAmount = "£1000";
            std::cout << "💰 Standard bail set at " << it->bailAmount << std::endl;
        }
    }
}

void LegalSystem::SetBail(const std::string& arrestId, const std::string& amount) {
    auto it = std::find_if(arrests.begin(), arrests.end(),
                          [&arrestId](const Arrest& a) { return a.id == arrestId; });
    
    if (it != arrests.end()) {
        it->bailAmount = amount;
        std::cout << "💰 Bail set at " << amount << " for arrest " << arrestId << std::endl;
    }
}

void LegalSystem::PostBail(const std::string& arrestId, const std::string& characterId) {
    auto it = std::find_if(arrests.begin(), arrests.end(),
                          [&arrestId](const Arrest& a) { return a.id == arrestId; });
    
    if (it != arrests.end()) {
        it->bailPosted = true;
        UpdateLegalStatus(characterId, LegalStatus::ON_BAIL);
        std::cout << "✅ Bail posted by " << characterId << " for arrest " << arrestId << std::endl;
    }
}

std::vector<Arrest> LegalSystem::GetActiveArrests() const {
    std::vector<Arrest> active;
    for (const auto& arrest : arrests) {
        if (!arrest.bailPosted) {
            active.push_back(arrest);
        }
    }
    return active;
}

void LegalSystem::AddPoliceOfficer(const PoliceOfficer& officer) {
    policeOfficers.push_back(officer);
    std::cout << "👮 New police officer added: " << officer.name << std::endl;
}

void LegalSystem::PromoteOfficer(const std::string& officerId) {
    for (auto& officer : policeOfficers) {
        if (officer.id == officerId) {
            switch (officer.rank) {
                case PoliceRank::CONSTABLE:
                    officer.rank = PoliceRank::SERGEANT;
                    break;
                case PoliceRank::SERGEANT:
                    officer.rank = PoliceRank::INSPECTOR;
                    break;
                case PoliceRank::INSPECTOR:
                    officer.rank = PoliceRank::CHIEF_INSPECTOR;
                    break;
                default:
                    break;
            }
            std::cout << "🎖️ Officer " << officer.name << " promoted!" << std::endl;
            break;
        }
    }
}

std::vector<PoliceOfficer> LegalSystem::GetAvailableOfficers() const {
    std::vector<PoliceOfficer> available;
    for (const auto& officer : policeOfficers) {
        if (officer.isOnDuty) {
            available.push_back(officer);
        }
    }
    return available;
}

// ============================================================================
// COURT SYSTEM IMPLEMENTATION
// ============================================================================

void LegalSystem::FileCase(const CourtCase& case_) {
    courtCases.push_back(case_);
    std::cout << "📄 Case filed: " << case_.id << " - Defendant: " << case_.defendantId << std::endl;
    
    // Update legal status
    UpdateLegalStatus(case_.defendantId, LegalStatus::CHARGED);
}

void LegalSystem::ScheduleCourtDate(const std::string& caseId, const std::chrono::system_clock::time_point& date) {
    auto it = std::find_if(courtCases.begin(), courtCases.end(),
                          [&caseId](const CourtCase& c) { return c.id == caseId; });
    
    if (it != courtCases.end()) {
        it->courtDate = date;
        std::cout << "📅 Court date scheduled for case " << caseId << std::endl;
    }
}

void LegalSystem::ConductTrial(const std::string& caseId) {
    auto it = std::find_if(courtCases.begin(), courtCases.end(),
                          [&caseId](const CourtCase& c) { return c.id == caseId; });
    
    if (it != courtCases.end()) {
        std::cout << "⚖️ Trial commencing for case " << caseId << std::endl;
        
        // Simulate trial process
        std::cout << "🎭 Opening statements presented" << std::endl;
        std::cout << "📋 Evidence presented" << std::endl;
        std::cout << "👥 Witnesses called" << std::endl;
        std::cout << "💬 Closing arguments made" << std::endl;
        
        // Simulate verdict (in real implementation, this would be based on evidence)
        std::random_device rd;
        std::mt19937 gen(rd());
        std::uniform_int_distribution<> dis(0, 1);
        
        if (dis(gen) == 0) {
            DeliverVerdict(caseId, "guilty");
        } else {
            DeliverVerdict(caseId, "not_guilty");
        }
    }
}

void LegalSystem::DeliverVerdict(const std::string& caseId, const std::string& verdict) {
    auto it = std::find_if(courtCases.begin(), courtCases.end(),
                          [&caseId](const CourtCase& c) { return c.id == caseId; });
    
    if (it != courtCases.end()) {
        it->verdict = verdict;
        std::cout << "⚖️ Verdict delivered: " << verdict << " for case " << caseId << std::endl;
        
        if (verdict == "guilty") {
            UpdateLegalStatus(it->defendantId, LegalStatus::CONVICTED);
            PassSentence(caseId, "jail_time");
        } else {
            UpdateLegalStatus(it->defendantId, LegalStatus::EXONERATED);
        }
    }
}

void LegalSystem::PassSentence(const std::string& caseId, const std::string& sentence) {
    auto it = std::find_if(courtCases.begin(), courtCases.end(),
                          [&caseId](const CourtCase& c) { return c.id == caseId; });
    
    if (it != courtCases.end()) {
        it->sentence = sentence;
        std::cout << "⚖️ Sentence passed: " << sentence << " for case " << caseId << std::endl;
        
        // Apply sentence to character
        // In a real implementation, this would update the character's status
    }
}

void LegalSystem::AddLawyer(const Lawyer& lawyer) {
    lawyers.push_back(lawyer);
    std::cout << "👨‍💼 New lawyer added: " << lawyer.name << " (" << lawyer.specialization << ")" << std::endl;
}

void LegalSystem::AddJudge(const Judge& judge) {
    judges.push_back(judge);
    std::cout << "👨‍⚖️ New judge added: " << judge.name << std::endl;
}

std::vector<Lawyer> LegalSystem::GetAvailableLawyers() const {
    std::vector<Lawyer> available;
    for (const auto& lawyer : lawyers) {
        if (lawyer.isAvailable) {
            available.push_back(lawyer);
        }
    }
    return available;
}

std::vector<Judge> LegalSystem::GetAvailableJudges() const {
    std::vector<Judge> available;
    for (const auto& judge : judges) {
        if (judge.isAvailable) {
            available.push_back(judge);
        }
    }
    return available;
}

// ============================================================================
// LEGAL RECORDS IMPLEMENTATION
// ============================================================================

void LegalSystem::UpdateLegalStatus(const std::string& characterId, LegalStatus status) {
    auto it = legalRecords.find(characterId);
    if (it != legalRecords.end()) {
        it->second.status = status;
    } else {
        LegalRecord newRecord;
        newRecord.characterId = characterId;
        newRecord.status = status;
        legalRecords[characterId] = newRecord;
    }
    
    std::cout << "📋 Legal status updated for " << characterId << ": " << static_cast<int>(status) << std::endl;
}

LegalRecord LegalSystem::GetLegalRecord(const std::string& characterId) const {
    auto it = legalRecords.find(characterId);
    if (it != legalRecords.end()) {
        return it->second;
    }
    
    // Return empty record if not found
    LegalRecord emptyRecord;
    emptyRecord.characterId = characterId;
    emptyRecord.status = LegalStatus::CLEAN_RECORD;
    return emptyRecord;
}

bool LegalSystem::HasCriminalRecord(const std::string& characterId) const {
    auto record = GetLegalRecord(characterId);
    return record.status != LegalStatus::CLEAN_RECORD && 
           record.status != LegalStatus::EXONERATED;
}

int LegalSystem::GetConvictionCount(const std::string& characterId) const {
    auto record = GetLegalRecord(characterId);
    return record.convictions.size();
}

bool LegalSystem::PassBackgroundCheck(const std::string& characterId, const std::string& checkType) {
    auto record = GetLegalRecord(characterId);
    
    if (checkType == "employment") {
        return record.status == LegalStatus::CLEAN_RECORD || 
               record.status == LegalStatus::ON_PROBATION;
    } else if (checkType == "security_clearance") {
        return record.status == LegalStatus::CLEAN_RECORD;
    } else if (checkType == "firearms") {
        return record.status == LegalStatus::CLEAN_RECORD && 
               record.convictions.empty();
    }
    
    return true; // Default pass
}

// ============================================================================
// EVIDENCE AND INVESTIGATION
// ============================================================================

void LegalSystem::CollectEvidence(const Evidence& evidence) {
    this->evidence.push_back(evidence);
    std::cout << "🔍 Evidence collected: " << evidence.description << std::endl;
}

void LegalSystem::ProcessEvidence(const std::string& evidenceId) {
    auto it = std::find_if(evidence.begin(), evidence.end(),
                          [&evidenceId](const Evidence& e) { return e.id == evidenceId; });
    
    if (it != evidence.end()) {
        std::cout << "🔬 Processing evidence: " << it->description << std::endl;
        
        // Simulate forensic analysis
        if (it->type == EvidenceType::PHYSICAL_EVIDENCE) {
            std::cout << "🧬 DNA analysis completed" << std::endl;
        } else if (it->type == EvidenceType::DIGITAL_EVIDENCE) {
            std::cout << "💻 Digital forensics completed" << std::endl;
        }
        
        it->isAdmissible = true;
    }
}

void LegalSystem::ConductForensicAnalysis(const std::string& evidenceId) {
    auto it = std::find_if(evidence.begin(), evidence.end(),
                          [&evidenceId](const Evidence& e) { return e.id == evidenceId; });
    
    if (it != evidence.end()) {
        std::cout << "🔬 Forensic analysis conducted on: " << it->description << std::endl;
        
        // Simulate different types of analysis
        switch (it->type) {
            case EvidenceType::PHYSICAL_EVIDENCE:
                std::cout << "🧬 DNA, fingerprint, and trace evidence analysis" << std::endl;
                break;
            case EvidenceType::DIGITAL_EVIDENCE:
                std::cout << "💻 Computer forensics and data recovery" << std::endl;
                break;
            case EvidenceType::DOCUMENTARY_EVIDENCE:
                std::cout << "📄 Document authentication and handwriting analysis" << std::endl;
                break;
            default:
                std::cout << "🔍 Standard evidence analysis" << std::endl;
                break;
        }
    }
}

// ============================================================================
// CORRECTIONAL SYSTEM
// ============================================================================

void LegalSystem::IncarcerateCharacter(const std::string& characterId, const std::string& prisonId, int sentenceLength) {
    auto it = std::find_if(prisons.begin(), prisons.end(),
                          [&prisonId](const Prison& p) { return p.id == prisonId; });
    
    if (it != prisons.end() && it->HasSpace()) {
        it->AddInmate(characterId);
        UpdateLegalStatus(characterId, LegalStatus::INCARCERATED);
        std::cout << "🔒 " << characterId << " incarcerated in " << it->name << " for " << sentenceLength << " months" << std::endl;
    }
}

void LegalSystem::ReleaseCharacter(const std::string& characterId) {
    for (auto& prison : prisons) {
        auto inmateIt = std::find(prison.inmates.begin(), prison.inmates.end(), characterId);
        if (inmateIt != prison.inmates.end()) {
            prison.RemoveInmate(characterId);
            UpdateLegalStatus(characterId, LegalStatus::ON_PAROLE);
            std::cout << "🔓 " << characterId << " released from " << prison.name << std::endl;
            break;
        }
    }
}

void LegalSystem::GrantParole(const std::string& characterId) {
    UpdateLegalStatus(characterId, LegalStatus::PAROLED);
    std::cout << "📋 Parole granted to " << characterId << std::endl;
}

void LegalSystem::AssignProbationOfficer(const std::string& characterId, const std::string& officerId) {
    auto it = legalRecords.find(characterId);
    if (it != legalRecords.end()) {
        it->second.currentProbationOfficer = officerId;
        std::cout << "👮 Probation officer " << officerId << " assigned to " << characterId << std::endl;
    }
}

bool LegalSystem::IsOnParole(const std::string& characterId) const {
    auto record = GetLegalRecord(characterId);
    return record.status == LegalStatus::PAROLED;
}

bool LegalSystem::IsOnProbation(const std::string& characterId) const {
    auto record = GetLegalRecord(characterId);
    return record.status == LegalStatus::ON_PROBATION;
}

// ============================================================================
// LEGAL PROCEDURES AND AUTOMATION
// ============================================================================

void LegalSystem::ProcessLegalProcedures() {
    std::cout << "⚖️ Processing legal procedures..." << std::endl;
    
    ProcessLegalTimeline();
    UpdateLegalStatuses();
    ProcessCourtCalendar();
    ProcessPrisonReleases();
    ProcessParoleHearings();
}

void LegalSystem::ApplyLegalConsequences(Character& character, const std::string& crimeType) {
    std::cout << "⚖️ Applying legal consequences for " << crimeType << " to " << character.GetName() << std::endl;
    
    // Apply stat penalties based on crime type
    if (crimeType == "assault") {
        character.GetStats().ModifyStat("reputation", -20);
        character.GetStats().ModifyStat("happiness", -15);
    } else if (crimeType == "theft") {
        character.GetStats().ModifyStat("reputation", -15);
        character.GetStats().ModifyStat("happiness", -10);
    } else if (crimeType == "fraud") {
        character.GetStats().ModifyStat("reputation", -25);
        character.GetStats().ModifyStat("happiness", -20);
    }
    
    // Update legal record
    UpdateLegalStatus(character.GetName(), LegalStatus::CONVICTED);
}

void LegalSystem::ProcessCriminalRecord(Character& character) {
    auto record = GetLegalRecord(character.GetName());
    
    if (record.status == LegalStatus::CONVICTED || record.status == LegalStatus::INCARCERATED) {
        // Apply employment restrictions
        character.GetStats().ModifyStat("career_prospects", -30);
        character.GetStats().ModifyStat("social_standing", -25);
    }
}

// ============================================================================
// REPORTING AND ANALYTICS
// ============================================================================

void LegalSystem::GenerateCrimeReport() {
    std::cout << "\n📊 CRIME REPORT" << std::endl;
    std::cout << "==============" << std::endl;
    std::cout << "Total Crimes Reported: " << reportedCrimes.size() << std::endl;
    std::cout << "Solved Crimes: " << std::count_if(reportedCrimes.begin(), reportedCrimes.end(),
                                                   [](const Crime& c) { return c.isSolved; }) << std::endl;
    std::cout << "Active Arrests: " << GetActiveArrests().size() << std::endl;
    std::cout << "Available Officers: " << GetAvailableOfficers().size() << std::endl;
}

void LegalSystem::GenerateCourtReport() {
    std::cout << "\n📊 COURT REPORT" << std::endl;
    std::cout << "==============" << std::endl;
    std::cout << "Total Cases: " << courtCases.size() << std::endl;
    std::cout << "Pending Cases: " << GetPendingCases().size() << std::endl;
    std::cout << "Available Judges: " << GetAvailableJudges().size() << std::endl;
    std::cout << "Available Lawyers: " << GetAvailableLawyers().size() << std::endl;
}

void LegalSystem::GeneratePrisonReport() {
    std::cout << "\n📊 PRISON REPORT" << std::endl;
    std::cout << "===============" << std::endl;
    for (const auto& prison : prisons) {
        std::cout << prison.name << ": " << prison.currentPopulation << "/" << prison.capacity 
                  << " (" << (prison.currentPopulation * 100.0f / prison.capacity) << "% full)" << std::endl;
    }
}

float LegalSystem::GetCrimeRate() const {
    // Calculate crimes per capita (simplified)
    return reportedCrimes.size() * 1000.0f / 100000.0f; // per 100,000 population
}

float LegalSystem::GetConvictionRate() const {
    int convictions = 0;
    int totalCases = courtCases.size();
    
    for (const auto& case_ : courtCases) {
        if (case_.verdict == "guilty") {
            convictions++;
        }
    }
    
    return totalCases > 0 ? (convictions * 100.0f / totalCases) : 0.0f;
}

float LegalSystem::GetPrisonOccupancyRate() const {
    int totalCapacity = 0;
    int totalPopulation = 0;
    
    for (const auto& prison : prisons) {
        totalCapacity += prison.capacity;
        totalPopulation += prison.currentPopulation;
    }
    
    return totalCapacity > 0 ? (totalPopulation * 100.0f / totalCapacity) : 0.0f;
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

std::string LegalSystem::GenerateCaseId() const {
    static int caseCounter = 1;
    std::ostringstream oss;
    oss << "CASE_" << std::setfill('0') << std::setw(6) << caseCounter++;
    return oss.str();
}

std::string LegalSystem::GenerateArrestId() const {
    static int arrestCounter = 1;
    std::ostringstream oss;
    oss << "ARREST_" << std::setfill('0') << std::setw(6) << arrestCounter++;
    return oss.str();
}

std::string LegalSystem::GenerateEvidenceId() const {
    static int evidenceCounter = 1;
    std::ostringstream oss;
    oss << "EVIDENCE_" << std::setfill('0') << std::setw(6) << evidenceCounter++;
    return oss.str();
}

std::vector<Crime> LegalSystem::GetUnsolvedCrimes() const {
    std::vector<Crime> unsolved;
    for (const auto& crime : reportedCrimes) {
        if (!crime.isSolved) {
            unsolved.push_back(crime);
        }
    }
    return unsolved;
}

std::vector<Crime> LegalSystem::GetCrimesByType(CrimeType type) const {
    std::vector<Crime> filtered;
    for (const auto& crime : reportedCrimes) {
        if (crime.type == type) {
            filtered.push_back(crime);
        }
    }
    return filtered;
}

std::vector<CourtCase> LegalSystem::GetPendingCases() const {
    std::vector<CourtCase> pending;
    for (const auto& case_ : courtCases) {
        if (case_.verdict.empty()) {
            pending.push_back(case_);
        }
    }
    return pending;
}

std::vector<CourtCase> LegalSystem::GetCasesByCourt(CourtType courtType) const {
    std::vector<CourtCase> filtered;
    for (const auto& case_ : courtCases) {
        if (case_.courtType == courtType) {
            filtered.push_back(case_);
        }
    }
    return filtered;
}

std::vector<std::string> LegalSystem::GetConvictions(const std::string& characterId) const {
    auto record = GetLegalRecord(characterId);
    return record.convictions;
}

PoliceOfficer LegalSystem::GetOfficerById(const std::string& officerId) const {
    for (const auto& officer : policeOfficers) {
        if (officer.id == officerId) {
            return officer;
        }
    }
    
    // Return empty officer if not found
    return {"", "", PoliceRank::CONSTABLE, "", {}, 0, {}, {}, 0.0f, false, ""};
}

Lawyer LegalSystem::GetLawyerById(const std::string& lawyerId) const {
    for (const auto& lawyer : lawyers) {
        if (lawyer.id == lawyerId) {
            return lawyer;
        }
    }
    
    // Return empty lawyer if not found
    return {"", "", "", {}, 0, 0.0f, "", {}, false};
}

Judge LegalSystem::GetJudgeById(const std::string& judgeId) const {
    for (const auto& judge : judges) {
        if (judge.id == judgeId) {
            return judge;
        }
    }
    
    // Return empty judge if not found
    return {"", "", CourtType::MAGISTRATE_COURT, 0, {}, "", false};
}

std::vector<std::string> LegalSystem::GetInmatesByPrison(const std::string& prisonId) const {
    for (const auto& prison : prisons) {
        if (prison.id == prisonId) {
            return prison.inmates;
        }
    }
    return {};
}

void LegalSystem::HandleLegalError(const std::string& error) {
    std::cerr << "❌ Legal System Error: " << error << std::endl;
}

void LegalSystem::LogLegalEvent(const std::string& event) {
    std::cout << "📝 Legal Event: " << event << std::endl;
}

// ============================================================================
// PRIVATE HELPER METHODS
// ============================================================================

void LegalSystem::ProcessLegalTimeline() {
    // Process time-based legal events
    auto now = std::chrono::system_clock::now();
    
    // Check for expired bails
    for (auto& arrest : arrests) {
        if (arrest.bailPosted) {
            // Check if bail period has expired
            // In a real implementation, this would check against a bail expiry date
        }
    }
}

void LegalSystem::UpdateLegalStatuses() {
    // Update legal statuses based on time and conditions
    for (auto& record : legalRecords) {
        // Check probation periods
        if (record.second.status == LegalStatus::ON_PROBATION) {
            auto now = std::chrono::system_clock::now();
            if (now > record.second.probationEndDate) {
                record.second.status = LegalStatus::CLEAN_RECORD;
                std::cout << "✅ Probation completed for " << record.first << std::endl;
            }
        }
    }
}

void LegalSystem::ProcessCourtCalendar() {
    // Process upcoming court dates
    auto now = std::chrono::system_clock::now();
    
    for (auto& case_ : courtCases) {
        if (case_.verdict.empty() && case_.courtDate <= now) {
            std::cout << "⚖️ Court date arrived for case " << case_.id << std::endl;
            ConductTrial(case_.id);
        }
    }
}

void LegalSystem::ProcessPrisonReleases() {
    // Process scheduled prison releases
    // In a real implementation, this would check against sentence end dates
}

void LegalSystem::ProcessParoleHearings() {
    // Process parole hearings
    // In a real implementation, this would check eligibility and schedule hearings
}

void LegalSystem::ValidateSystemIntegrity() {
    // Validate system data integrity
    for (const auto& case_ : courtCases) {
        if (!IsValidCase(case_)) {
            std::cerr << "⚠️ Invalid court case detected: " << case_.id << std::endl;
        }
    }
    
    for (const auto& arrest : arrests) {
        if (!IsValidArrest(arrest)) {
            std::cerr << "⚠️ Invalid arrest detected: " << arrest.id << std::endl;
        }
    }
}

bool LegalSystem::IsValidCase(const CourtCase& case_) const {
    return !case_.id.empty() && !case_.defendantId.empty();
}

bool LegalSystem::IsValidArrest(const Arrest& arrest) const {
    return !arrest.id.empty() && !arrest.suspectId.empty();
}
