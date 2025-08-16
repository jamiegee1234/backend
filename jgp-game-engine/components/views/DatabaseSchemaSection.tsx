import React from 'react';
import { DatabaseIconSvg } from './Icons';

const SQL_SCHEMA = `
-- Glory Management Database Setup
-- Run this in your Supabase SQL Editor

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Core Celebrities Table
CREATE TABLE IF NOT EXISTS celebrities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    industry VARCHAR(50) NOT NULL, -- acting, music, sports, social_media, business, modeling
    record_successes INTEGER DEFAULT 0,
    record_failures INTEGER DEFAULT 0,
    record_neutral INTEGER DEFAULT 0,
    nationality VARCHAR(100),
    age INTEGER,
    portrait_url VARCHAR(500),
    personality_type VARCHAR(50) DEFAULT 'balanced', -- outgoing, introverted, controversial, professional
    manager VARCHAR(255),
    amateur_career VARCHAR(50),
    professional_career VARCHAR(50),
    debut_date DATE,
    retired BOOLEAN DEFAULT FALSE,
    voice_profile JSONB DEFAULT '{}',
    social_media_followers INTEGER DEFAULT 0,
    net_worth DECIMAL(15,2) DEFAULT 0,
    
    -- Enhanced Entertainment Stats (1-100 scale)
    charisma INTEGER DEFAULT 50,
    talent INTEGER DEFAULT 50,
    marketability INTEGER DEFAULT 50,
    work_ethic INTEGER DEFAULT 50,
    adaptability INTEGER DEFAULT 50,
    creativity INTEGER DEFAULT 50,
    professionalism INTEGER DEFAULT 50,
    media_savvy INTEGER DEFAULT 50,
    networking INTEGER DEFAULT 50,
    brand_value DECIMAL(15,2) DEFAULT 0,
    fan_engagement INTEGER DEFAULT 50,
    industry_respect INTEGER DEFAULT 50,
    
    -- Career Information
    career_stage VARCHAR(20) DEFAULT 'rising', -- rising, star, superstar, icon, legend, retired
    total_projects INTEGER DEFAULT 0,
    successful_projects INTEGER DEFAULT 0,
    failed_projects INTEGER DEFAULT 0,
    current_contract_value DECIMAL(15,2) DEFAULT 0,
    
    -- Industry-specific skills
    acting_skills JSONB DEFAULT '{}',
    music_skills JSONB DEFAULT '{}',
    sports_skills JSONB DEFAULT '{}',
    social_media_skills JSONB DEFAULT '{}',
    business_skills JSONB DEFAULT '{}',
    modeling_skills JSONB DEFAULT '{}',
    
    -- Health & Performance
    physical_health INTEGER DEFAULT 100,
    mental_health INTEGER DEFAULT 100,
    stress_level INTEGER DEFAULT 0,
    energy_level INTEGER DEFAULT 100,
    burnout_risk INTEGER DEFAULT 0,
    
    -- AI-Generated Content
    ai_portrait_url VARCHAR(500),
    ai_voice_profile JSONB DEFAULT '{}',
    ai_personality_traits JSONB DEFAULT '{}',
    ai_background_story TEXT,
    
    -- Status
    is_available BOOLEAN DEFAULT TRUE,
    current_project_id UUID,
    next_available_date TIMESTAMP,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Core Events Table
CREATE TABLE IF NOT EXISTS events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    celebrity_id UUID REFERENCES celebrities(id) ON DELETE CASCADE,
    event_type VARCHAR(50) NOT NULL, -- performance, interview, appearance, project, competition
    venue_id UUID,
    venue_name VARCHAR(255) NOT NULL,
    date TIMESTAMP NOT NULL,
    result VARCHAR(50),
    performance_score DECIMAL(3,2),
    audience_reaction JSONB DEFAULT '{}',
    scheduled_duration INTEGER DEFAULT 120, -- minutes
    actual_duration INTEGER,
    success_level VARCHAR(20) DEFAULT 'neutral', -- success, failure, neutral
    award_eligible BOOLEAN DEFAULT FALSE,
    award_id UUID,
    status VARCHAR(20) DEFAULT 'scheduled',
    commentary_audio_url VARCHAR(500),
    
    -- Financial Data
    revenue_generated DECIMAL(15,2),
    costs_incurred DECIMAL(15,2),
    profit_margin DECIMAL(5,2),
    
    -- Ratings & Reactions
    event_rating DECIMAL(3,2),
    audience_satisfaction DECIMAL(3,2),
    media_coverage_rating DECIMAL(3,2),
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Press Quotes Table
CREATE TABLE IF NOT EXISTS press_quotes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_id UUID REFERENCES events(id) ON DELETE CASCADE,
    celebrity_id UUID REFERENCES celebrities(id) ON DELETE CASCADE,
    quote_text TEXT NOT NULL,
    quote_type VARCHAR(50) DEFAULT 'general', -- interview, press_conference, social_media, controversy
    sentiment_score DECIMAL(3,2),
    audio_url VARCHAR(500),
    media_reactions JSONB DEFAULT '[]',
    public_sentiment_score DECIMAL(3,2),
    viral_score INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Awards Table
CREATE TABLE IF NOT EXISTS awards (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    industry VARCHAR(50) NOT NULL,
    awarding_body VARCHAR(100) NOT NULL,
    current_holder_id UUID REFERENCES celebrities(id),
    is_prestigious BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Rankings Table
CREATE TABLE IF NOT EXISTS rankings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    industry VARCHAR(50) NOT NULL,
    ranking_type VARCHAR(50) NOT NULL, -- popularity, influence, earnings, talent
    rank INTEGER NOT NULL,
    celebrity_id UUID REFERENCES celebrities(id) ON DELETE CASCADE,
    points DECIMAL(10,2) DEFAULT 0,
    previous_rank INTEGER,
    movement VARCHAR(20),
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Venues Table
CREATE TABLE IF NOT EXISTS venues (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    country VARCHAR(100) NOT NULL,
    capacity INTEGER,
    venue_type VARCHAR(50), -- theater, stadium, studio, outdoor, virtual
    region VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Managers Table
CREATE TABLE IF NOT EXISTS managers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    company VARCHAR(255),
    specialization VARCHAR(100), -- acting, music, sports, multi_industry
    reputation_score DECIMAL(3,2) DEFAULT 5.0,
    client_count INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Press Questions Table
CREATE TABLE IF NOT EXISTS press_questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_id UUID REFERENCES events(id) ON DELETE CASCADE,
    question_text TEXT NOT NULL,
    question_type VARCHAR(50), -- career, personal, controversy, future_plans
    difficulty_level INTEGER DEFAULT 1,
    ai_generated BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for performance
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_celebrities_industry ON celebrities(industry);
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_celebrities_name ON celebrities(name);
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_celebrities_nationality ON celebrities(nationality);
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_celebrities_personality ON celebrities(personality_type);

CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_events_celebrity ON events(celebrity_id);
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_events_type ON events(event_type);
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_events_date ON events(date);
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_events_status ON events(status);

CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_press_quotes_event ON press_quotes(event_id);
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_press_quotes_celebrity ON press_quotes(celebrity_id);

CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_rankings_industry ON rankings(industry);
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_rankings_celebrity ON rankings(celebrity_id);
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_rankings_type ON rankings(ranking_type);

CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_awards_industry ON awards(industry);
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_awards_holder ON awards(current_holder_id);

-- Full-text search indexes
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_celebrities_name_search ON celebrities USING gin(to_tsvector('english', name));
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_venues_name_search ON venues USING gin(to_tsvector('english', name));
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_press_quotes_text_search ON press_quotes USING gin(to_tsvector('english', quote_text));

-- Row Level Security (RLS) Policies
ALTER TABLE celebrities ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE press_quotes ENABLE ROW LEVEL SECURITY;
ALTER TABLE awards ENABLE ROW LEVEL SECURITY;
ALTER TABLE rankings ENABLE ROW LEVEL SECURITY;
ALTER TABLE venues ENABLE ROW LEVEL SECURITY;
ALTER TABLE managers ENABLE ROW LEVEL SECURITY;
ALTER TABLE press_questions ENABLE ROW LEVEL SECURITY;

-- Basic RLS policies (can be enhanced based on user roles)
CREATE POLICY "Allow public read access" ON celebrities FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON events FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON press_quotes FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON awards FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON rankings FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON venues FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON managers FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON press_questions FOR SELECT USING (true);

-- Update trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create update triggers
CREATE TRIGGER update_celebrities_updated_at BEFORE UPDATE ON celebrities
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_events_updated_at BEFORE UPDATE ON events
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_press_quotes_updated_at BEFORE UPDATE ON press_quotes
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to calculate celebrity success rate
CREATE OR REPLACE FUNCTION calculate_celebrity_success_rate(celebrity_id UUID)
RETURNS DECIMAL(5,2) AS $$
DECLARE
    total_events INTEGER;
    successful_events INTEGER;
    success_rate DECIMAL(5,2);
BEGIN
    SELECT 
        COUNT(*) INTO total_events,
        COUNT(CASE WHEN success_level = 'success' THEN 1 END) INTO successful_events
    FROM events 
    WHERE celebrity_id = $1;
    
    IF total_events = 0 THEN
        RETURN 0.00;
    ELSE
        success_rate := (successful_events::DECIMAL / total_events::DECIMAL) * 100;
        RETURN ROUND(success_rate, 2);
    END IF;
END;
$$ LANGUAGE plpgsql;

-- Function to update celebrity record based on events
CREATE OR REPLACE FUNCTION update_celebrity_record()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'UPDATE' OR TG_OP = 'INSERT' THEN
        -- Update celebrity record based on event results
        UPDATE celebrities 
        SET 
            record_successes = (
                SELECT COUNT(*) 
                FROM events 
                WHERE celebrity_id = NEW.celebrity_id 
                AND success_level = 'success'
            ),
            record_failures = (
                SELECT COUNT(*) 
                FROM events 
                WHERE celebrity_id = NEW.celebrity_id 
                AND success_level = 'failure'
            ),
            record_neutral = (
                SELECT COUNT(*) 
                FROM events 
                WHERE celebrity_id = NEW.celebrity_id 
                AND success_level = 'neutral'
            )
        WHERE id = NEW.celebrity_id;
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for updating celebrity records
CREATE TRIGGER update_celebrity_records_trigger
    AFTER INSERT OR UPDATE ON events
    FOR EACH ROW
    EXECUTE FUNCTION update_celebrity_record();

-- Insert sample data
INSERT INTO celebrities (
    name, industry, record_successes, record_failures, record_neutral, age, 
    personality_type, social_media_followers, net_worth, charisma, talent, 
    marketability, work_ethic, adaptability, creativity, professionalism, 
    media_savvy, networking, brand_value, fan_engagement, industry_respect,
    career_stage, total_projects, successful_projects, failed_projects,
    current_contract_value, physical_health, mental_health, stress_level,
    energy_level, burnout_risk, is_available, retired
) VALUES 
(
    'Alex Rivera', 'acting', 15, 3, 2, 28, 'outgoing', 2500000, 15000000,
    85, 78, 82, 75, 80, 72, 88, 85, 78, 12000000, 85, 78,
    'star', 20, 15, 3, 5000000, 90, 85, 25, 80, 15, true, false
),
(
    'Maya Chen', 'music', 12, 1, 1, 24, 'professional', 5000000, 25000000,
    90, 92, 88, 95, 85, 95, 90, 88, 82, 20000000, 92, 85,
    'superstar', 18, 12, 1, 8000000, 85, 88, 30, 75, 20, true, false
);

-- Insert sample events
INSERT INTO events (
    celebrity_id, event_type, venue_name, date, performance_score,
    success_level, status, scheduled_duration, actual_duration,
    revenue_generated, costs_incurred, profit_margin, event_rating,
    audience_satisfaction, media_coverage_rating
) VALUES 
(
    (SELECT id FROM celebrities WHERE name = 'Alex Rivera' LIMIT 1),
    'performance', 'Hollywood Bowl', '2024-02-15T20:00:00Z', 8.5,
    'success', 'completed', 120, 125, 500000, 150000, 70, 8.8, 9.0, 8.5
);

-- Insert sample awards
INSERT INTO awards (
    name, industry, awarding_body, current_holder_id, is_prestigious
) VALUES 
(
    'Best Actor - Drama', 'acting', 'Entertainment Awards',
    (SELECT id FROM celebrities WHERE name = 'Alex Rivera' LIMIT 1), true
);

COMMIT;
`.trim();

const syntaxHighlight = (sql) => {
    return sql
        .replace(/--.*$/gm, '<span class="text-slate-500">$&</span>') // Comments
        .replace(/\b(CREATE|TABLE|IF|NOT|EXISTS|PRIMARY|KEY|DEFAULT|REFERENCES|ON|DELETE|CASCADE|ALTER|ENABLE|ROW|LEVEL|SECURITY|POLICY|FOR|SELECT|USING|FUNCTION|RETURNS|TRIGGER|AS|LANGUAGE|INSERT|INTO|VALUES|UPDATE|SET|WHERE|FROM|COUNT|CASE|WHEN|THEN|END|BEGIN|DECLARE|INDEX|CONCURRENTLY|VIEW|PROCEDURE|EXTENSION|WITH|REPLACE|OR|DATABASE|SCHEMA|TRUNCATE|DROP|GRANT|REVOKE|COMMIT|ROLLBACK)\b/g, '<span class="text-cyan-400 font-semibold">$&</span>') // Keywords
        .replace(/\b(VARCHAR|INTEGER|UUID|BOOLEAN|JSONB|DECIMAL|DATE|TIMESTAMP|TEXT|TRIGGER|plpgsql)\b/g, '<span class="text-yellow-400">$&</span>') // Types
        .replace(/\b(gen_random_uuid|CURRENT_TIMESTAMP|to_tsvector|NOW|true|false|NULL)\b/g, '<span class="text-purple-400">$&</span>') // Functions and constants
        .replace(/('[^']*')/g, '<span class="text-green-400">$&</span>'); // Strings
};

const DatabaseSchemaSection = () => {
    const highlightedSchema = syntaxHighlight(SQL_SCHEMA);

    return React.createElement('section', { id: "schema", className: "my-16 md:my-24" },
        React.createElement('div', { className: "text-center" },
            React.createElement(DatabaseIconSvg, { className: "w-16 h-16 mx-auto text-cyan-400" }),
            React.createElement('h2', { className: "text-3xl md:text-4xl font-bold text-cyan-300 mt-4 mb-4 tracking-widest uppercase" }, "Backend Architecture"),
            React.createElement('p', { className: "max-w-3xl mx-auto text-slate-400 mb-12" },
                "The Glory Management engine is designed to be backed by a robust and scalable database. Below is the core PostgreSQL schema, optimized for Supabase, that powers the persistent world, tracking every celebrity's journey, every event, and every headline."
            ),
        ),
        React.createElement('div', { className: "max-w-5xl mx-auto bg-slate-950/70 border border-slate-700 rounded-lg shadow-2xl shadow-slate-950/50 overflow-hidden" },
            React.createElement('div', { className: "p-4 bg-slate-800/50 border-b border-slate-700 flex items-center justify-between" },
                React.createElement('h3', { className: "font-semibold text-slate-300" }, "database_schema.sql"),
                React.createElement('span', { className: "text-xs text-slate-500" }, "PostgreSQL (Supabase)"),
            ),
            React.createElement('pre', { className: "p-4 text-sm overflow-x-auto max-h-[60vh]" },
                React.createElement('code', {
                    className: "font-mono text-slate-300",
                    dangerouslySetInnerHTML: { __html: highlightedSchema }
                })
            )
        )
    );
};

export default DatabaseSchemaSection;
