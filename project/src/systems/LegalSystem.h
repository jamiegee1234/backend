#pragma once
#include "../Character.h"
#include <string>
#include <vector>
#include <unordered_map>
#include <memory>
#include <chrono>
#include <functional>

// ============================================================================
// LEGAL SYSTEM ENUMS AND STRUCTURES
// ============================================================================

enum class CrimeType {
    TRAFFIC_VIOLATION,      // Speeding, parking violations
    PETTY_THEFT,           // Shoplifting, minor theft
    VANDALISM,             // Property damage
    ASSAULT,               // Physical violence
    FRAUD,                 // Financial crimes
    DRUG_POSSESSION,       // Illegal substances
    DRUNK_DRIVING,         // DUI/DWI
    BURGLARY,              // Breaking and entering
    ROBBERY,               // Armed robbery
    MURDER,                // Homicide
    WHITE_COLLAR_CRIME,    // Corporate fraud, embezzlement
    CYBER_CRIME,           // Hacking, online fraud
    DOMESTIC_VIOLENCE,     // Family violence
    SEXUAL_ASSAULT,        // Sexual crimes
    TERRORISM,             // Terrorist activities
    ORGANIZED_CRIME        // Gang activities, racketeering
};

enum class LegalStatus {
    CLEAN_RECORD,          // No criminal history
    SUSPECT,               // Under investigation
    ARRESTED,              // In custody
    CHARGED,               // Formal charges filed
    ON_BAIL,               // Released on bail
    ON_PROBATION,          // Under probation supervision
    CONVICTED,             // Found guilty
    INCARCERATED,          // Serving prison sentence
    PAROLED,               // Early release on parole
    EXONERATED,            // Cleared of charges
    PARDONED               // Official pardon
};

enum class CourtType {
    MAGISTRATE_COURT,      // Minor offenses, traffic
    SHERIFF_COURT,         // Civil cases, small claims
    HIGH_COURT,            // Serious criminal cases
    COURT_OF_SESSION,      // Civil cases, appeals
    COURT_OF_APPEAL,       // Criminal appeals
    SUPREME_COURT,         // Final appeals
    CORONER_COURT,         // Death investigations
    YOUTH_COURT            // Juvenile cases
};

enum class PoliceRank {
    CONSTABLE,             // Entry level officer
    SERGEANT,              // Supervisory role
    INSPECTOR,             // Investigation leader
    CHIEF_INSPECTOR,       // Senior management
    SUPERINTENDENT,        // Area commander
    CHIEF_SUPERINTENDENT,  // Regional commander
    ASSISTANT_CHIEF,       // Deputy chief
    CHIEF_CONSTABLE        // Head of police force
};

enum class EvidenceType {
    PHYSICAL_EVIDENCE,     // DNA, fingerprints, objects
    WITNESS_TESTIMONY,     // Eyewitness accounts
    DOCUMENTARY_EVIDENCE,  // Documents, records
    DIGITAL_EVIDENCE,      // Computer files, emails
    EXPERT_TESTIMONY,      // Professional opinions
    SURVEILLANCE_FOOTAGE,  // Video recordings
    AUDIO_EVIDENCE,        // Recordings, phone calls
    PHOTOGRAPHIC_EVIDENCE  // Photographs, videos
};

enum class SentenceType {
    DISCHARGE,             // No punishment
    FINE,                  // Monetary penalty
    COMMUNITY_SERVICE,     // Unpaid work
    PROBATION,             // Supervised release
    SUSPENDED_SENTENCE,    // Jail time suspended
    HOUSE_ARREST,          // Confined to home
    JAIL_TIME,             // Short-term incarceration
    PRISON_SENTENCE,       // Long-term incarceration
    DEATH_PENALTY          // Capital punishment
};

// ============================================================================
// LEGAL ENTITIES AND STRUCTURES
// ============================================================================

struct Crime {
    std::string id;
    CrimeType type;
    std::string description;
    std::string location;
    std::chrono::system_clock::time_point dateTime;
    std::vector<std::string> witnesses;
    std::vector<std::string> evidence;
    int severityLevel; // 1-10 scale
    float monetaryValue; // Value of stolen/damaged property
    bool isViolent;
    bool isSolved;
    std::string perpetratorId;
    
    void AddEvidence(const std::string& evidenceId);
    void AddWitness(const std::string& witnessId);
    void Solve(const std::string& perpetratorId);
    float CalculateSeverity() const;
};

struct Arrest {
    std::string id;
    std::string suspectId;
    std::string arrestingOfficerId;
    std::string crimeId;
    std::chrono::system_clock::time_point arrestTime;
    std::string location;
    std::vector<std::string> charges;
    bool wasResisting;
    bool wasArmed;
    std::string bailAmount;
    bool bailPosted;
    
    void AddCharge(const std::string& charge);
    void SetBail(const std::string& amount);
    void PostBail();
    bool IsEligibleForBail() const;
};

struct CourtCase {
    std::string id;
    std::string defendantId;
    std::string prosecutorId;
    std::string defenseAttorneyId;
    std::string judgeId;
    CourtType courtType;
    std::vector<std::string> charges;
    std::vector<std::string> evidence;
    std::vector<std::string> witnesses;
    std::chrono::system_clock::time_point courtDate;
    bool isJuryTrial;
    std::string verdict; // "guilty", "not_guilty", "hung_jury"
    std::string sentence;
    bool isAppealed;
    
    void AddCharge(const std::string& charge);
    void AddEvidence(const std::string& evidenceId);
    void AddWitness(const std::string& witnessId);
    void SetVerdict(const std::string& verdict);
    void SetSentence(const std::string& sentence);
    void FileAppeal();
};

struct LegalRecord {
    std::string characterId;
    LegalStatus status;
    std::vector<Arrest> arrests;
    std::vector<CourtCase> courtCases;
    std::vector<std::string> convictions;
    std::vector<std::string> acquittals;
    std::string currentProbationOfficer;
    std::chrono::system_clock::time_point probationEndDate;
    bool isOnParole;
    std::chrono::system_clock::time_point paroleEndDate;
    
    void AddArrest(const Arrest& arrest);
    void AddCourtCase(const CourtCase& case_);
    void UpdateStatus(LegalStatus newStatus);
    bool HasCriminalRecord() const;
    int GetConvictionCount() const;
    std::chrono::system_clock::time_point GetLastArrestDate() const;
};

struct PoliceOfficer {
    std::string id;
    std::string name;
    PoliceRank rank;
    std::string department;
    std::vector<std::string> specializations; // "homicide", "narcotics", "traffic"
    int yearsOfService;
    std::vector<std::string> solvedCases;
    std::vector<std::string> arrests;
    float performanceRating;
    bool isOnDuty;
    std::string currentAssignment;
    
    void Promote();
    void AddSolvedCase(const std::string& caseId);
    void AddArrest(const std::string& arrestId);
    void UpdatePerformanceRating(float rating);
    bool CanArrest() const;
};

struct Lawyer {
    std::string id;
    std::string name;
    std::string specialization; // "criminal", "civil", "family", "corporate"
    std::vector<std::string> cases;
    int winRate; // Percentage of cases won
    float hourlyRate;
    std::string lawFirm;
    std::vector<std::string> clients;
    bool isAvailable;
    
    void AddCase(const std::string& caseId);
    void UpdateWinRate();
    void SetAvailability(bool available);
    bool CanTakeCase(const std::string& caseType) const;
};

struct Judge {
    std::string id;
    std::string name;
    CourtType courtType;
    int yearsOnBench;
    std::vector<std::string> presidedCases;
    std::string reputation; // "fair", "harsh", "lenient"
    bool isAvailable;
    
    void AddPresidedCase(const std::string& caseId);
    void UpdateReputation(const std::string& newReputation);
    bool CanPresideOver(const CourtType& caseType) const;
};

struct Evidence {
    std::string id;
    EvidenceType type;
    std::string description;
    std::string location;
    std::chrono::system_clock::time_point collectionDate;
    std::string collectedBy;
    std::string caseId;
    bool isAdmissible;
    std::string chainOfCustody;
    
    void SetAdmissibility(bool admissible);
    void UpdateChainOfCustody(const std::string& handler);
    bool IsValid() const;
};

struct Prison {
    std::string id;
    std::string name;
    std::string location;
    int capacity;
    int currentPopulation;
    std::vector<std::string> inmates;
    std::string securityLevel; // "minimum", "medium", "maximum"
    std::vector<std::string> programs; // "education", "rehabilitation", "work"
    
    void AddInmate(const std::string& inmateId);
    void RemoveInmate(const std::string& inmateId);
    bool HasSpace() const;
    float GetOccupancyRate() const;
};

// ============================================================================
// LEGAL SYSTEM CLASS
// ============================================================================

class LegalSystem {
private:
    // Police system
    std::vector<PoliceOfficer> policeOfficers;
    std::vector<Crime> reportedCrimes;
    std::vector<Arrest> arrests;
    
    // Court system
    std::vector<Lawyer> lawyers;
    std::vector<Judge> judges;
    std::vector<CourtCase> courtCases;
    
    // Legal records
    std::unordered_map<std::string, LegalRecord> legalRecords;
    
    // Evidence and investigation
    std::vector<Evidence> evidence;
    
    // Correctional system
    std::vector<Prison> prisons;
    
    // System state
    bool isInitialized;
    std::chrono::system_clock::time_point lastUpdate;
    
public:
    LegalSystem();
    ~LegalSystem();
    
    // ============================================================================
    // SYSTEM INITIALIZATION
    // ============================================================================
    
    void Initialize();
    void InitializePoliceForce();
    void InitializeCourtSystem();
    void InitializePrisons();
    void LoadLegalRecords();
    
    // ============================================================================
    // POLICE SYSTEM
    // ============================================================================
    
    // Crime reporting and investigation
    void ReportCrime(const Crime& crime);
    void InvestigateCrime(const std::string& crimeId, const std::string& officerId);
    void SolveCrime(const std::string& crimeId, const std::string& perpetratorId);
    std::vector<Crime> GetUnsolvedCrimes() const;
    std::vector<Crime> GetCrimesByType(CrimeType type) const;
    
    // Arrests and law enforcement
    void MakeArrest(const Arrest& arrest);
    void ProcessArrest(const std::string& arrestId);
    void SetBail(const std::string& arrestId, const std::string& amount);
    void PostBail(const std::string& arrestId, const std::string& characterId);
    std::vector<Arrest> GetActiveArrests() const;
    
    // Police management
    void AddPoliceOfficer(const PoliceOfficer& officer);
    void PromoteOfficer(const std::string& officerId);
    void AssignOfficer(const std::string& officerId, const std::string& assignment);
    std::vector<PoliceOfficer> GetAvailableOfficers() const;
    PoliceOfficer GetOfficerById(const std::string& officerId) const;
    
    // ============================================================================
    // COURT SYSTEM
    // ============================================================================
    
    // Case management
    void FileCase(const CourtCase& case_);
    void ScheduleCourtDate(const std::string& caseId, const std::chrono::system_clock::time_point& date);
    void AssignJudge(const std::string& caseId, const std::string& judgeId);
    void AssignLawyer(const std::string& caseId, const std::string& lawyerId, bool isDefense);
    std::vector<CourtCase> GetPendingCases() const;
    std::vector<CourtCase> GetCasesByCourt(CourtType courtType) const;
    
    // Trial proceedings
    void ConductTrial(const std::string& caseId);
    void PresentEvidence(const std::string& caseId, const std::string& evidenceId);
    void CallWitness(const std::string& caseId, const std::string& witnessId);
    void DeliverVerdict(const std::string& caseId, const std::string& verdict);
    void PassSentence(const std::string& caseId, const std::string& sentence);
    
    // Appeals
    void FileAppeal(const std::string& caseId, const std::string& grounds);
    void ProcessAppeal(const std::string& caseId);
    void OverturnVerdict(const std::string& caseId);
    
    // Legal professionals
    void AddLawyer(const Lawyer& lawyer);
    void AddJudge(const Judge& judge);
    std::vector<Lawyer> GetAvailableLawyers() const;
    std::vector<Judge> GetAvailableJudges() const;
    Lawyer GetLawyerById(const std::string& lawyerId) const;
    Judge GetJudgeById(const std::string& judgeId) const;
    
    // ============================================================================
    // LEGAL RECORDS AND STATUS
    // ============================================================================
    
    // Character legal status
    void UpdateLegalStatus(const std::string& characterId, LegalStatus status);
    LegalRecord GetLegalRecord(const std::string& characterId) const;
    bool HasCriminalRecord(const std::string& characterId) const;
    int GetConvictionCount(const std::string& characterId) const;
    std::vector<std::string> GetConvictions(const std::string& characterId) const;
    
    // Background checks
    bool PassBackgroundCheck(const std::string& characterId, const std::string& checkType);
    std::string GetBackgroundCheckResult(const std::string& characterId);
    void RequestBackgroundCheck(const std::string& characterId, const std::string& requesterId);
    
    // ============================================================================
    // EVIDENCE AND INVESTIGATION
    // ============================================================================
    
    // Evidence management
    void CollectEvidence(const Evidence& evidence);
    void ProcessEvidence(const std::string& evidenceId);
    void SubmitEvidence(const std::string& evidenceId, const std::string& caseId);
    std::vector<Evidence> GetEvidenceByCase(const std::string& caseId) const;
    std::vector<Evidence> GetEvidenceByType(EvidenceType type) const;
    
    // Investigation tools
    void ConductForensicAnalysis(const std::string& evidenceId);
    void InterviewWitness(const std::string& witnessId, const std::string& caseId);
    void PerformSurveillance(const std::string& targetId, const std::string& caseId);
    void ExecuteSearchWarrant(const std::string& location, const std::string& caseId);
    
    // ============================================================================
    // CORRECTIONAL SYSTEM
    // ============================================================================
    
    // Prison management
    void AddPrison(const Prison& prison);
    void IncarcerateCharacter(const std::string& characterId, const std::string& prisonId, int sentenceLength);
    void ReleaseCharacter(const std::string& characterId);
    void TransferInmate(const std::string& characterId, const std::string& newPrisonId);
    std::vector<std::string> GetInmatesByPrison(const std::string& prisonId) const;
    
    // Parole and probation
    void GrantParole(const std::string& characterId);
    void RevokeParole(const std::string& characterId);
    void AssignProbationOfficer(const std::string& characterId, const std::string& officerId);
    void MonitorProbation(const std::string& characterId);
    bool IsOnParole(const std::string& characterId) const;
    bool IsOnProbation(const std::string& characterId) const;
    
    // ============================================================================
    // LEGAL PROCEDURES AND AUTOMATION
    // ============================================================================
    
    // Automated legal processes
    void ProcessLegalProcedures();
    void UpdateLegalStatuses();
    void ProcessCourtCalendar();
    void ProcessPrisonReleases();
    void ProcessParoleHearings();
    
    // Legal consequences
    void ApplyLegalConsequences(Character& character, const std::string& crimeType);
    void ProcessCriminalRecord(Character& character);
    void ApplyEmploymentRestrictions(Character& character);
    void ApplyTravelRestrictions(Character& character);
    void ApplyVotingRights(Character& character);
    
    // ============================================================================
    // REPORTING AND ANALYTICS
    // ============================================================================
    
    // Legal reports
    void GenerateCrimeReport();
    void GenerateCourtReport();
    void GeneratePrisonReport();
    void GenerateLegalStatistics();
    
    // Analytics
    float GetCrimeRate() const;
    float GetConvictionRate() const;
    float GetPrisonOccupancyRate() const;
    std::vector<std::string> GetMostWanted() const;
    std::vector<std::string> GetHighProfileCases() const;
    
    // ============================================================================
    // UTILITY FUNCTIONS
    // ============================================================================
    
    // Helper functions
    std::string GenerateCaseId() const;
    std::string GenerateArrestId() const;
    std::string GenerateEvidenceId() const;
    bool IsValidCase(const CourtCase& case_) const;
    bool IsValidArrest(const Arrest& arrest) const;
    void ValidateLegalSystem() const;
    
    // Error handling
    void HandleLegalError(const std::string& error);
    void LogLegalEvent(const std::string& event);
    void ValidateLegalRecord(const LegalRecord& record) const;
    
private:
    // Internal helper methods
    void InitializeDefaultPoliceForce();
    void InitializeDefaultCourtSystem();
    void InitializeDefaultPrisons();
    void ProcessLegalTimeline();
    void UpdateCharacterLegalStatus(Character& character);
    void ApplySentenceToCharacter(Character& character, const std::string& sentence);
    void ProcessLegalEvents();
    void CleanupExpiredRecords();
    void ValidateSystemIntegrity();
};
