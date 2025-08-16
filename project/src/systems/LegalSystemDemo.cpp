#include "LegalSystem.h"
#include "../Character.h"
#include <iostream>
#include <memory>

class LegalSystemDemo {
private:
    std::unique_ptr<LegalSystem> legalSystem;
    Character testCharacter;

public:
    LegalSystemDemo() {
        std::cout << "⚖️ Initializing Legal System Demo..." << std::endl;
        
        legalSystem = std::make_unique<LegalSystem>();
        legalSystem->Initialize();
        
        // Create test character
        testCharacter = Character("Alex Johnson", "Male", 1990);
        testCharacter.SetFame(15);
        testCharacter.GetFinances().SetBalance(5000);
        testCharacter.GetStats().SetStat("intelligence", 70);
        testCharacter.GetStats().SetStat("charisma", 65);
        testCharacter.GetStats().SetStat("fitness", 75);
        testCharacter.GetStats().SetStat("creativity", 60);
        testCharacter.GetStats().SetStat("health", 80);
        testCharacter.GetStats().SetStat("energy", 85);
        testCharacter.GetStats().SetStat("happiness", 70);
    }

    void RunLegalSystemDemo() {
        std::cout << "\n🚨 ABERDEEN LEGAL SYSTEM DEMONSTRATION" << std::endl;
        std::cout << "=====================================" << std::endl;

        DemoPoliceSystem();
        DemoCourtSystem();
        DemoLegalRecords();
        DemoEvidenceSystem();
        DemoCorrectionalSystem();
        DemoLegalConsequences();
        DemoBackgroundChecks();
        DemoLegalReporting();

        std::cout << "\n✅ Legal System Demonstration Complete!" << std::endl;
        GenerateLegalReport();
    }

private:
    void DemoPoliceSystem() {
        std::cout << "\n👮 POLICE SYSTEM DEMONSTRATION" << std::endl;
        std::cout << "============================" << std::endl;

        // Report a crime
        Crime trafficViolation = {
            "crime_001", CrimeType::TRAFFIC_VIOLATION, "Speeding in city center",
            "Union Street, Aberdeen", std::chrono::system_clock::now(),
            {"witness_001"}, {"evidence_001"}, 3, 0.0f, false, false, ""
        };
        legalSystem->ReportCrime(trafficViolation);

        // Report a more serious crime
        Crime assault = {
            "crime_002", CrimeType::ASSAULT, "Bar fight at local pub",
            "The Blue Lamp, Aberdeen", std::chrono::system_clock::now(),
            {"witness_002", "witness_003"}, {"evidence_002", "evidence_003"}, 7, 0.0f, true, false, ""
        };
        legalSystem->ReportCrime(assault);

        // Investigate crimes
        legalSystem->InvestigateCrime("crime_001", "officer_001");
        legalSystem->InvestigateCrime("crime_002", "officer_002");

        // Solve crimes
        legalSystem->SolveCrime("crime_001", "suspect_001");
        legalSystem->SolveCrime("crime_002", "suspect_002");

        // Make arrests
        Arrest arrest1 = {
            "arrest_001", "suspect_001", "officer_001", "crime_001",
            std::chrono::system_clock::now(), "Union Street", {"speeding"}, false, false, "£200", false
        };
        legalSystem->MakeArrest(arrest1);

        Arrest arrest2 = {
            "arrest_002", "suspect_002", "officer_002", "crime_002",
            std::chrono::system_clock::now(), "The Blue Lamp", {"assault", "disorderly_conduct"}, true, false, "£5000", false
        };
        legalSystem->MakeArrest(arrest2);

        // Process arrests
        legalSystem->ProcessArrest("arrest_001");
        legalSystem->ProcessArrest("arrest_002");

        // Set and post bail
        legalSystem->SetBail("arrest_001", "£200");
        legalSystem->PostBail("arrest_001", "suspect_001");

        legalSystem->SetBail("arrest_002", "£5000");
        legalSystem->PostBail("arrest_002", "suspect_002");

        // Promote an officer
        legalSystem->PromoteOfficer("officer_001");

        std::cout << "✅ Police system demonstration completed" << std::endl;
    }

    void DemoCourtSystem() {
        std::cout << "\n🏛️ COURT SYSTEM DEMONSTRATION" << std::endl;
        std::cout << "============================" << std::endl;

        // File court cases
        CourtCase trafficCase = {
            "case_001", "suspect_001", "prosecutor_001", "lawyer_001", "judge_001",
            CourtType::MAGISTRATE_COURT, {"speeding"}, {"evidence_001"}, {"witness_001"},
            std::chrono::system_clock::now(), false, "", "", false
        };
        legalSystem->FileCase(trafficCase);

        CourtCase assaultCase = {
            "case_002", "suspect_002", "prosecutor_002", "lawyer_002", "judge_001",
            CourtType::HIGH_COURT, {"assault", "disorderly_conduct"}, {"evidence_002", "evidence_003"}, {"witness_002", "witness_003"},
            std::chrono::system_clock::now(), true, "", "", false
        };
        legalSystem->FileCase(assaultCase);

        // Schedule court dates
        auto tomorrow = std::chrono::system_clock::now() + std::chrono::hours(24);
        legalSystem->ScheduleCourtDate("case_001", tomorrow);
        legalSystem->ScheduleCourtDate("case_002", tomorrow + std::chrono::hours(2));

        // Conduct trials
        legalSystem->ConductTrial("case_001");
        legalSystem->ConductTrial("case_002");

        // Add more lawyers and judges
        Lawyer newLawyer = {
            "lawyer_003", "David Robertson", "criminal", {"case_003"},
            78, 175.0f, "Robertson Legal", {"client_004"}, true
        };
        legalSystem->AddLawyer(newLawyer);

        Judge newJudge = {
            "judge_003", "Hon. Lord Campbell", CourtType::SHERIFF_COURT, 6,
            {"case_004"}, "fair", true
        };
        legalSystem->AddJudge(newJudge);

        std::cout << "✅ Court system demonstration completed" << std::endl;
    }

    void DemoLegalRecords() {
        std::cout << "\n📋 LEGAL RECORDS DEMONSTRATION" << std::endl;
        std::cout << "============================" << std::endl;

        // Update legal statuses
        legalSystem->UpdateLegalStatus("suspect_001", LegalStatus::CHARGED);
        legalSystem->UpdateLegalStatus("suspect_002", LegalStatus::CONVICTED);

        // Check legal records
        auto record1 = legalSystem->GetLegalRecord("suspect_001");
        auto record2 = legalSystem->GetLegalRecord("suspect_002");

        std::cout << "Suspect 1 Status: " << static_cast<int>(record1.status) << std::endl;
        std::cout << "Suspect 2 Status: " << static_cast<int>(record2.status) << std::endl;

        // Check criminal records
        std::cout << "Suspect 1 has criminal record: " << (legalSystem->HasCriminalRecord("suspect_001") ? "Yes" : "No") << std::endl;
        std::cout << "Suspect 2 has criminal record: " << (legalSystem->HasCriminalRecord("suspect_002") ? "Yes" : "No") << std::endl;

        // Get conviction counts
        std::cout << "Suspect 1 convictions: " << legalSystem->GetConvictionCount("suspect_001") << std::endl;
        std::cout << "Suspect 2 convictions: " << legalSystem->GetConvictionCount("suspect_002") << std::endl;

        // Update status to probation
        legalSystem->UpdateLegalStatus("suspect_001", LegalStatus::ON_PROBATION);
        legalSystem->AssignProbationOfficer("suspect_001", "probation_officer_001");

        std::cout << "✅ Legal records demonstration completed" << std::endl;
    }

    void DemoEvidenceSystem() {
        std::cout << "\n🔍 EVIDENCE SYSTEM DEMONSTRATION" << std::endl;
        std::cout << "==============================" << std::endl;

        // Collect evidence
        Evidence dnaEvidence = {
            "evidence_001", EvidenceType::PHYSICAL_EVIDENCE, "DNA sample from crime scene",
            "Union Street", std::chrono::system_clock::now(), "officer_001", "crime_001", true, "officer_001"
        };
        legalSystem->CollectEvidence(dnaEvidence);

        Evidence videoEvidence = {
            "evidence_002", EvidenceType::SURVEILLANCE_FOOTAGE, "CCTV footage from pub",
            "The Blue Lamp", std::chrono::system_clock::now(), "officer_002", "crime_002", true, "officer_002"
        };
        legalSystem->CollectEvidence(videoEvidence);

        Evidence witnessStatement = {
            "evidence_003", EvidenceType::WITNESS_TESTIMONY, "Witness statement from bystander",
            "Police Station", std::chrono::system_clock::now(), "officer_002", "crime_002", true, "officer_002"
        };
        legalSystem->CollectEvidence(witnessStatement);

        // Process evidence
        legalSystem->ProcessEvidence("evidence_001");
        legalSystem->ProcessEvidence("evidence_002");
        legalSystem->ProcessEvidence("evidence_003");

        // Conduct forensic analysis
        legalSystem->ConductForensicAnalysis("evidence_001");
        legalSystem->ConductForensicAnalysis("evidence_002");

        std::cout << "✅ Evidence system demonstration completed" << std::endl;
    }

    void DemoCorrectionalSystem() {
        std::cout << "\n🔒 CORRECTIONAL SYSTEM DEMONSTRATION" << std::endl;
        std::cout << "==================================" << std::endl;

        // Incarcerate characters
        legalSystem->IncarcerateCharacter("suspect_002", "prison_001", 24); // 24 months

        // Check prison status
        auto inmates = legalSystem->GetInmatesByPrison("prison_001");
        std::cout << "Prison 1 inmates: " << inmates.size() << std::endl;

        // Grant parole
        legalSystem->GrantParole("suspect_002");

        // Check parole status
        std::cout << "Suspect 2 on parole: " << (legalSystem->IsOnParole("suspect_002") ? "Yes" : "No") << std::endl;

        // Assign probation officer
        legalSystem->AssignProbationOfficer("suspect_001", "probation_officer_001");

        // Check probation status
        std::cout << "Suspect 1 on probation: " << (legalSystem->IsOnProbation("suspect_001") ? "Yes" : "No") << std::endl;

        std::cout << "✅ Correctional system demonstration completed" << std::endl;
    }

    void DemoLegalConsequences() {
        std::cout << "\n⚖️ LEGAL CONSEQUENCES DEMONSTRATION" << std::endl;
        std::cout << "=================================" << std::endl;

        // Apply legal consequences to character
        legalSystem->ApplyLegalConsequences(testCharacter, "assault");

        // Process criminal record effects
        legalSystem->ProcessCriminalRecord(testCharacter);

        // Show character stats after legal consequences
        std::cout << "Character reputation after assault: " << testCharacter.GetStats().GetStat("reputation") << std::endl;
        std::cout << "Character happiness after assault: " << testCharacter.GetStats().GetStat("happiness") << std::endl;

        // Apply different crime consequences
        Character fraudCharacter = Character("Fraudster", "Female", 1985);
        legalSystem->ApplyLegalConsequences(fraudCharacter, "fraud");

        std::cout << "Fraudster reputation: " << fraudCharacter.GetStats().GetStat("reputation") << std::endl;
        std::cout << "Fraudster happiness: " << fraudCharacter.GetStats().GetStat("happiness") << std::endl;

        std::cout << "✅ Legal consequences demonstration completed" << std::endl;
    }

    void DemoBackgroundChecks() {
        std::cout << "\n🔍 BACKGROUND CHECKS DEMONSTRATION" << std::endl;
        std::cout << "=================================" << std::endl;

        // Test background checks for different purposes
        std::cout << "Clean character employment check: " << (legalSystem->PassBackgroundCheck("clean_character", "employment") ? "Pass" : "Fail") << std::endl;
        std::cout << "Clean character security clearance: " << (legalSystem->PassBackgroundCheck("clean_character", "security_clearance") ? "Pass" : "Fail") << std::endl;
        std::cout << "Clean character firearms license: " << (legalSystem->PassBackgroundCheck("clean_character", "firearms") ? "Pass" : "Fail") << std::endl;

        std::cout << "Convicted character employment check: " << (legalSystem->PassBackgroundCheck("suspect_002", "employment") ? "Pass" : "Fail") << std::endl;
        std::cout << "Convicted character security clearance: " << (legalSystem->PassBackgroundCheck("suspect_002", "security_clearance") ? "Pass" : "Fail") << std::endl;
        std::cout << "Convicted character firearms license: " << (legalSystem->PassBackgroundCheck("suspect_002", "firearms") ? "Pass" : "Fail") << std::endl;

        std::cout << "Probation character employment check: " << (legalSystem->PassBackgroundCheck("suspect_001", "employment") ? "Pass" : "Fail") << std::endl;

        std::cout << "✅ Background checks demonstration completed" << std::endl;
    }

    void DemoLegalReporting() {
        std::cout << "\n📊 LEGAL REPORTING DEMONSTRATION" << std::endl;
        std::cout << "===============================" << std::endl;

        // Generate various reports
        legalSystem->GenerateCrimeReport();
        legalSystem->GenerateCourtReport();
        legalSystem->GeneratePrisonReport();

        // Show statistics
        std::cout << "\n📈 LEGAL STATISTICS" << std::endl;
        std::cout << "=================" << std::endl;
        std::cout << "Crime Rate: " << legalSystem->GetCrimeRate() << " per 100,000 population" << std::endl;
        std::cout << "Conviction Rate: " << legalSystem->GetConvictionRate() << "%" << std::endl;
        std::cout << "Prison Occupancy Rate: " << legalSystem->GetPrisonOccupancyRate() << "%" << std::endl;

        std::cout << "✅ Legal reporting demonstration completed" << std::endl;
    }

    void GenerateLegalReport() {
        std::cout << "\n📋 LEGAL SYSTEM SUMMARY REPORT" << std::endl;
        std::cout << "=============================" << std::endl;

        std::cout << "🎯 LEGAL SYSTEM FEATURES DEMONSTRATED:" << std::endl;
        std::cout << "✅ Police System (Crime reporting, investigation, arrests)" << std::endl;
        std::cout << "✅ Court System (Case filing, trials, verdicts, sentencing)" << std::endl;
        std::cout << "✅ Legal Records (Status tracking, criminal history)" << std::endl;
        std::cout << "✅ Evidence System (Collection, processing, forensics)" << std::endl;
        std::cout << "✅ Correctional System (Prisons, parole, probation)" << std::endl;
        std::cout << "✅ Legal Consequences (Character stat effects)" << std::endl;
        std::cout << "✅ Background Checks (Employment, security, firearms)" << std::endl;
        std::cout << "✅ Legal Reporting (Crime, court, prison statistics)" << std::endl;

        std::cout << "\n🏛️ LEGAL SYSTEM COMPONENTS:" << std::endl;
        std::cout << "👮 Police Force: Crime investigation and law enforcement" << std::endl;
        std::cout << "⚖️ Court System: Legal proceedings and justice" << std::endl;
        std::cout << "🔒 Correctional System: Rehabilitation and punishment" << std::endl;
        std::cout << "📋 Legal Records: Criminal history and status tracking" << std::endl;
        std::cout << "🔍 Evidence Management: Forensic analysis and investigation" << std::endl;

        std::cout << "\n🚀 LEGAL SYSTEM INTEGRATION:" << std::endl;
        std::cout << "✅ Seamlessly integrated with existing character system" << std::endl;
        std::cout << "✅ Affects character stats and life outcomes" << std::endl;
        std::cout << "✅ Provides realistic legal consequences" << std::endl;
        std::cout << "✅ Supports background checks for employment" << std::endl;
        std::cout << "✅ Tracks criminal history and legal status" << std::endl;

        std::cout << "\n🎉 LEGAL SYSTEM READY FOR INTEGRATION!" << std::endl;
        std::cout << "The comprehensive legal system adds realistic law enforcement," << std::endl;
        std::cout << "court proceedings, and justice features to Aberdeen Life!" << std::endl;
    }
};

int main() {
    std::cout << "⚖️ ABERDEEN LIFE - LEGAL SYSTEM DEMONSTRATION" << std::endl;
    std::cout << "=============================================" << std::endl;
    std::cout << "Demonstrating comprehensive police, courts, and justice features..." << std::endl;

    try {
        LegalSystemDemo demo;
        demo.RunLegalSystemDemo();
        
        std::cout << "\n🎉 LEGAL SYSTEM DEMONSTRATION COMPLETE!" << std::endl;
        std::cout << "The legal system is ready for integration with Aberdeen Life!" << std::endl;
        
    } catch (const std::exception& e) {
        std::cerr << "\n❌ LEGAL SYSTEM DEMO FAILED: " << e.what() << std::endl;
        return 1;
    }

    return 0;
}
