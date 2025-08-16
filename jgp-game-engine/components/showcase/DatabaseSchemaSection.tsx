import React from 'react';
import { DatabaseIconSvg } from '../Icons';

const SQL_SCHEMA = `
-- Glory Management Database Setup
-- Run this in your Supabase SQL Editor

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Core Celebrities Table
CREATE TABLE IF NOT EXISTS celebrities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    industry VARCHAR(50) NOT NULL, -- acting, music, sports, social_media
    record_successes INTEGER DEFAULT 0,
    record_failures INTEGER DEFAULT 0,
    age INTEGER,
    portrait_url VARCHAR(500),
    retired BOOLEAN DEFAULT FALSE,
    -- Core Stats (1-100 scale)
    charisma INTEGER DEFAULT 50,
    talent INTEGER DEFAULT 50,
    marketability INTEGER DEFAULT 50,
    work_ethic INTEGER DEFAULT 50,
    -- Career Info
    career_stage VARCHAR(20) DEFAULT 'rising', -- rising, star, superstar, icon
    -- Health & Performance
    physical_health INTEGER DEFAULT 100,
    mental_health INTEGER DEFAULT 100,
    stress_level INTEGER DEFAULT 0,
    -- Status
    is_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Core Events Table
CREATE TABLE IF NOT EXISTS events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    celebrity_id UUID REFERENCES celebrities(id) ON DELETE CASCADE,
    event_type VARCHAR(50) NOT NULL, -- performance, interview, project
    venue_name VARCHAR(255) NOT NULL,
    date TIMESTAMP NOT NULL,
    result VARCHAR(50),
    success_level VARCHAR(20) DEFAULT 'neutral', -- success, failure, neutral
    status VARCHAR(20) DEFAULT 'scheduled',
    -- Financial Data
    revenue_generated DECIMAL(15,2),
    costs_incurred DECIMAL(15,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Press Quotes Table
CREATE TABLE IF NOT EXISTS press_quotes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_id UUID REFERENCES events(id) ON DELETE CASCADE,
    celebrity_id UUID REFERENCES celebrities(id) ON DELETE CASCADE,
    quote_text TEXT NOT NULL,
    sentiment_score DECIMAL(3,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_celebrities_industry ON celebrities(industry);
CREATE INDEX IF NOT EXISTS idx_celebrities_name ON celebrities(name);
CREATE INDEX IF NOT EXISTS idx_events_celebrity ON events(celebrity_id);
CREATE INDEX IF NOT EXISTS idx_events_type ON events(event_type);
CREATE INDEX IF NOT EXISTS idx_events_date ON events(date);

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

-- Insert sample data
INSERT INTO celebrities (
    name, industry, record_successes, record_failures, age, charisma, talent, marketability, work_ethic
) VALUES 
('Alex Rivera', 'acting', 15, 3, 28, 85, 78, 82, 75),
('Maya Chen', 'music', 12, 1, 24, 90, 92, 88, 95);
`.trim();

const syntaxHighlight = (sql) => {
    if (!sql) return '';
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
