#!/usr/bin/env node

/**
 * Integration Verification Script
 * 
 * This script verifies that all integrated systems are working properly
 * according to the Integration Wiring specification.
 * 
 * Usage: node scripts/verify-integration.js
 */

const fs = require('fs');
const path = require('path');

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m'
};

// Test results tracking
const results = {
  passed: 0,
  failed: 0,
  total: 0,
  details: []
};

// Helper functions
function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function logHeader(title) {
  log('\n' + '='.repeat(60), 'bright');
  log(` ${title}`, 'bright');
  log('='.repeat(60), 'bright');
}

function logTest(testName, passed, details = '') {
  const status = passed ? 'PASS' : 'FAIL';
  const color = passed ? 'green' : 'red';
  const icon = passed ? '✓' : '✗';
  
  log(`${icon} ${testName}: ${status}`, color);
  if (details) {
    log(`  ${details}`, 'yellow');
  }
  
  results.total++;
  if (passed) {
    results.passed++;
  } else {
    results.failed++;
  }
  
  results.details.push({ testName, passed, details });
}

// File existence checks
function checkFileExists(filePath, description) {
  const exists = fs.existsSync(filePath);
  logTest(description, exists, exists ? '' : `File not found: ${filePath}`);
  return exists;
}

// Directory structure checks
function checkDirectoryStructure() {
  logHeader('Directory Structure Verification');
  
  const requiredDirs = [
    'lib/game/integration',
    'lib/game/combat',
    'lib/game/combat/multi-sport-expansion-engine',
    'lib/game/combat/dream-world-engine',
    'app/api/simulate',
    'app/api/sports',
    'app/api/dream-world',
    'app/api/integration',
    'components/combat',
    'components/multi-sport',
    'components/dream-world',
    'components/integration'
  ];
  
  requiredDirs.forEach(dir => {
    const fullPath = path.join(process.cwd(), dir);
    checkFileExists(fullPath, `Directory exists: ${dir}`);
  });
}

// Core integration files check
function checkIntegrationFiles() {
  logHeader('Core Integration Files Verification');
  
  const requiredFiles = [
    'lib/game/integration/IntegrationWiring.ts',
    'lib/game/integration/SharedDataContracts.ts',
    'lib/game/integration/APIGateway.ts',
    'lib/game/integration/README.md'
  ];
  
  requiredFiles.forEach(file => {
    const fullPath = path.join(process.cwd(), file);
    checkFileExists(fullPath, `Integration file exists: ${file}`);
  });
}

// Engine files check
function checkEngineFiles() {
  logHeader('Engine Files Verification');
  
  const engineFiles = [
    // Fight Simulation Engine
    'lib/game/combat/FightSimulationEngine.ts',
    'lib/game/combat/EnhancedIntegratedFightService.ts',
    'lib/game/combat/IntegratedFightService.ts',
    
    // Multi-Sport Expansion Engine
    'lib/game/combat/multi-sport-expansion-engine/MultiSportExpansionEngine.ts',
    'lib/game/combat/multi-sport-expansion-engine/types.ts',
    'lib/game/combat/multi-sport-expansion-engine/constants.ts',
    'lib/game/combat/multi-sport-expansion-engine/README.md',
    
    // Dream World Engine
    'lib/game/combat/dream-world-engine/DreamWorldEngine.ts',
    'lib/game/combat/dream-world-engine/types.ts',
    'lib/game/combat/dream-world-engine/README.md'
  ];
  
  engineFiles.forEach(file => {
    const fullPath = path.join(process.cwd(), file);
    checkFileExists(fullPath, `Engine file exists: ${file}`);
  });
}

// API endpoints check
function checkAPIEndpoints() {
  logHeader('API Endpoints Verification');
  
  const apiEndpoints = [
    'app/api/simulate/fight-with-hype/route.ts',
    'app/api/simulate/fight/route.ts',
    'app/api/simulate/round/route.ts',
    'app/api/simulate/fight-with-hype-and-scouting/route.ts',
    'app/api/stats/fight_report/route.ts',
    'app/api/scout/fighters/route.ts',
    'app/api/sports/add/route.ts',
    'app/api/sports/league/route.ts',
    'app/api/sports/transfer/route.ts',
    'app/api/sports/cross-sport/route.ts',
    'app/api/sports/kpis/route.ts',
    'app/api/dream-world/trigger/route.ts',
    'app/api/dream-world/share/route.ts',
    'app/api/dream-world/kpis/route.ts',
    'app/api/integration/status/route.ts'
  ];
  
  apiEndpoints.forEach(endpoint => {
    const fullPath = path.join(process.cwd(), endpoint);
    checkFileExists(fullPath, `API endpoint exists: ${endpoint}`);
  });
}

// UI components check
function checkUIComponents() {
  logHeader('UI Components Verification');
  
  const uiComponents = [
    'components/combat/FightSimulationPanel.tsx',
    'components/multi-sport/MultiSportExpansionPanel.tsx',
    'components/dream-world/DreamWorldPanel.tsx',
    'components/integration/IntegrationStatusDashboard.tsx'
  ];
  
  uiComponents.forEach(component => {
    const fullPath = path.join(process.cwd(), component);
    checkFileExists(component, `UI component exists: ${component}`);
  });
}

// Database schema check
function checkDatabaseSchema() {
  logHeader('Database Schema Verification');
  
  const schemaFiles = [
    'supabase-schema-super-sports.sql'
  ];
  
  schemaFiles.forEach(schema => {
    const fullPath = path.join(process.cwd(), schema);
    checkFileExists(schema, `Database schema exists: ${schema}`);
  });
}

// Type definitions check
function checkTypeDefinitions() {
  logHeader('Type Definitions Verification');
  
  const typeFiles = [
    'lib/game/types/GameTypes.ts',
    'lib/game/combat/scouting-&-recruitment-engine/types.ts',
    'lib/game/combat/multi-sport-expansion-engine/types.ts',
    'lib/game/combat/dream-world-engine/types.ts'
  ];
  
  typeFiles.forEach(typeFile => {
    const fullPath = path.join(process.cwd(), typeFile);
    checkFileExists(typeFile, `Type definitions exist: ${typeFile}`);
  });
}

// Integration wiring compliance check
function checkIntegrationWiringCompliance() {
  logHeader('Integration Wiring Compliance Check');
  
  // Check for required constants and patterns
  const integrationFile = path.join(process.cwd(), 'lib/game/integration/IntegrationWiring.ts');
  if (fs.existsSync(integrationFile)) {
    const content = fs.readFileSync(integrationFile, 'utf8');
    
    // Check for required constants
    const hasEventTopics = content.includes('EVENT_TOPICS');
    const hasEventTypes = content.includes('EVENT_TYPES');
    const hasGameEvent = content.includes('interface GameEvent');
    const hasEventBus = content.includes('class IntegrationEventBus');
    const hasOrchestrator = content.includes('class ServiceOrchestrator');
    const hasManager = content.includes('class IntegrationWiringManager');
    
    logTest('Integration Wiring Constants', hasEventTopics, hasEventTopics ? '' : 'Missing EVENT_TOPICS');
    logTest('Integration Wiring Event Types', hasEventTypes, hasEventTypes ? '' : 'Missing EVENT_TYPES');
    logTest('Integration Wiring GameEvent Interface', hasGameEvent, hasGameEvent ? '' : 'Missing GameEvent interface');
    logTest('Integration Wiring Event Bus', hasEventBus, hasEventBus ? '' : 'Missing IntegrationEventBus class');
    logTest('Integration Wiring Orchestrator', hasOrchestrator, hasOrchestrator ? '' : 'Missing ServiceOrchestrator class');
    logTest('Integration Wiring Manager', hasManager, hasManager ? '' : 'Missing IntegrationWiringManager class');
  } else {
    logTest('Integration Wiring File', false, 'IntegrationWiring.ts not found');
  }
}

// Shared data contracts check
function checkSharedDataContracts() {
  logHeader('Shared Data Contracts Verification');
  
  const contractsFile = path.join(process.cwd(), 'lib/game/integration/SharedDataContracts.ts');
  if (fs.existsSync(contractsFile)) {
    const content = fs.readFileSync(contractsFile, 'utf8');
    
    // Check for required interfaces
    const hasFighter = content.includes('interface Fighter');
    const hasFightEvent = content.includes('interface FightEvent');
    const hasSimResult = content.includes('interface SimResult');
    const hasVenue = content.includes('interface Venue');
    const hasOrganization = content.includes('interface Organization');
    const hasSport = content.includes('interface Sport');
    const hasDream = content.includes('interface Dream');
    
    logTest('Shared Data Contracts - Fighter', hasFighter, hasFighter ? '' : 'Missing Fighter interface');
    logTest('Shared Data Contracts - FightEvent', hasFightEvent, hasFightEvent ? '' : 'Missing FightEvent interface');
    logTest('Shared Data Contracts - SimResult', hasSimResult, hasSimResult ? '' : 'Missing SimResult interface');
    logTest('Shared Data Contracts - Venue', hasVenue, hasVenue ? '' : 'Missing Venue interface');
    logTest('Shared Data Contracts - Organization', hasOrganization, hasOrganization ? '' : 'Missing Organization interface');
    logTest('Shared Data Contracts - Sport', hasSport, hasSport ? '' : 'Missing Sport interface');
    logTest('Shared Data Contracts - Dream', hasDream, hasDream ? '' : 'Missing Dream interface');
  } else {
    logTest('Shared Data Contracts File', false, 'SharedDataContracts.ts not found');
  }
}

// API Gateway check
function checkAPIGateway() {
  logHeader('API Gateway Verification');
  
  const gatewayFile = path.join(process.cwd(), 'lib/game/integration/APIGateway.ts');
  if (fs.existsSync(gatewayFile)) {
    const content = fs.readFileSync(gatewayFile, 'utf8');
    
    // Check for required components
    const hasGatewayClass = content.includes('class APIGateway');
    const hasContextExtraction = content.includes('extractContext');
    const hasRequestRouting = content.includes('routeRequest');
    const hasEngineRouting = content.includes('routeToMainEngine') || content.includes('routeToSimEngine');
    
    logTest('API Gateway Class', hasGatewayClass, hasGatewayClass ? '' : 'Missing APIGateway class');
    logTest('API Gateway Context Extraction', hasContextExtraction, hasContextExtraction ? '' : 'Missing context extraction');
    logTest('API Gateway Request Routing', hasRequestRouting, hasRequestRouting ? '' : 'Missing request routing');
    logTest('API Gateway Engine Routing', hasEngineRouting, hasEngineRouting ? '' : 'Missing engine routing methods');
  } else {
    logTest('API Gateway File', false, 'APIGateway.ts not found');
  }
}

// Summary and recommendations
function generateSummary() {
  logHeader('Integration Verification Summary');
  
  const passRate = ((results.passed / results.total) * 100).toFixed(1);
  
  log(`Total Tests: ${results.total}`, 'bright');
  log(`Passed: ${results.passed}`, 'green');
  log(`Failed: ${results.failed}`, 'red');
  log(`Pass Rate: ${passRate}%`, passRate >= 80 ? 'green' : passRate >= 60 ? 'yellow' : 'red');
  
  if (results.failed > 0) {
    log('\nFailed Tests:', 'red');
    results.details
      .filter(r => !r.passed)
      .forEach(r => {
        log(`  - ${r.testName}: ${r.details}`, 'red');
      });
  }
  
  log('\nRecommendations:', 'cyan');
  if (passRate >= 90) {
    log('  ✅ Excellent! Integration is working well.', 'green');
    log('  💡 Consider adding more comprehensive tests.', 'yellow');
  } else if (passRate >= 80) {
    log('  ⚠️  Good integration, but some issues need attention.', 'yellow');
    log('  🔧 Fix failed tests before production deployment.', 'red');
  } else if (passRate >= 60) {
    log('  ⚠️  Integration has significant issues.', 'yellow');
    log('  🚨 Review and fix all failed tests.', 'red');
    log('  📋 Check the failed test details above.', 'yellow');
  } else {
    log('  ❌ Integration is not working properly.', 'red');
    log('  🚨 Major issues detected. Review all failed tests.', 'red');
    log('  🔧 Fix all issues before proceeding.', 'red');
  }
  
  log('\nNext Steps:', 'cyan');
  if (results.failed === 0) {
    log('  1. Run integration tests in development environment', 'green');
    log('  2. Test all API endpoints manually', 'green');
    log('  3. Verify event bus communication', 'green');
    log('  4. Test workflow orchestration', 'green');
    log('  5. Deploy to staging environment', 'green');
  } else {
    log('  1. Fix all failed tests', 'red');
    log('  2. Re-run this verification script', 'yellow');
    log('  3. Ensure all required files exist', 'yellow');
    log('  4. Check file permissions and paths', 'yellow');
    log('  5. Verify TypeScript compilation', 'yellow');
  }
}

// Main execution
function main() {
  log('WORLD-SIM Integration Verification Script', 'bright');
  log('==========================================', 'bright');
  log('Verifying all integrated systems...\n', 'cyan');
  
  try {
    // Run all verification checks
    checkDirectoryStructure();
    checkIntegrationFiles();
    checkEngineFiles();
    checkAPIEndpoints();
    checkUIComponents();
    checkDatabaseSchema();
    checkTypeDefinitions();
    checkIntegrationWiringCompliance();
    checkSharedDataContracts();
    checkAPIGateway();
    
    // Generate summary
    generateSummary();
    
    // Exit with appropriate code
    process.exit(results.failed === 0 ? 0 : 1);
    
  } catch (error) {
    log(`\n❌ Verification script failed: ${error.message}`, 'red');
    log('Please check the error and re-run the script.', 'yellow');
    process.exit(1);
  }
}

// Run the script
if (require.main === module) {
  main();
}

module.exports = {
  checkDirectoryStructure,
  checkIntegrationFiles,
  checkEngineFiles,
  checkAPIEndpoints,
  checkUIComponents,
  checkDatabaseSchema,
  checkTypeDefinitions,
  checkIntegrationWiringCompliance,
  checkSharedDataContracts,
  checkAPIGateway,
  generateSummary
};
