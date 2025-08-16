-- Aberdeen Life Game Database Schema
-- Run this in your Supabase SQL editor to set up the required tables

-- Enable Row Level Security
ALTER DATABASE postgres SET "app.jwt_secret" TO 'your-jwt-secret-here';

-- Users table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.users (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    username TEXT UNIQUE NOT NULL,
    avatar_url TEXT,
    preferences JSONB DEFAULT '{"theme": "system", "language": "en", "notifications": true}'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Game saves table
CREATE TABLE IF NOT EXISTS public.game_saves (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    save_name TEXT NOT NULL,
    game_state JSONB NOT NULL,
    metadata JSONB NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, save_name)
);

-- Characters table
CREATE TABLE IF NOT EXISTS public.characters (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    character_data JSONB NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Inventories table
CREATE TABLE IF NOT EXISTS public.inventories (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    inventory_data JSONB NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Quests table
CREATE TABLE IF NOT EXISTS public.quests (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    quest_data JSONB NOT NULL,
    status TEXT DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- World states table
CREATE TABLE IF NOT EXISTS public.world_states (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    world_data JSONB NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Fight Simulation Tables
CREATE TABLE IF NOT EXISTS public.fight_results (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    match_id TEXT NOT NULL,
    boxer_a_id TEXT NOT NULL,
    boxer_b_id TEXT NOT NULL,
    weight_class TEXT NOT NULL,
    rounds_scheduled INTEGER NOT NULL,
    rounds_completed INTEGER NOT NULL,
    winner_id TEXT,
    result TEXT NOT NULL, -- KO, TKO, UD, MD, SD, DQ, NC, Draw
    crowd_excitement_score DECIMAL(3,2) DEFAULT 0.00,
    total_fight_time INTEGER, -- seconds
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.round_by_round (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    fight_id UUID REFERENCES public.fight_results(id) ON DELETE CASCADE NOT NULL,
    round_number INTEGER NOT NULL,
    boxer_a_score INTEGER NOT NULL,
    boxer_b_score INTEGER NOT NULL,
    boxer_a_punches_thrown INTEGER NOT NULL,
    boxer_a_punches_landed INTEGER NOT NULL,
    boxer_b_punches_thrown INTEGER NOT NULL,
    boxer_b_punches_landed INTEGER NOT NULL,
    knockdowns JSONB DEFAULT '[]'::jsonb,
    highlights JSONB DEFAULT '[]'::jsonb,
    corner_advice_a JSONB,
    corner_advice_b JSONB,
    strategy_changes JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.punch_stats (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    fight_id UUID REFERENCES public.fight_results(id) ON DELETE CASCADE NOT NULL,
    boxer_id TEXT NOT NULL,
    punch_type TEXT NOT NULL, -- jab, hook, uppercut, body_shot, power_shot
    total_thrown INTEGER NOT NULL DEFAULT 0,
    total_landed INTEGER NOT NULL DEFAULT 0,
    total_damage INTEGER NOT NULL DEFAULT 0,
    accuracy_percentage DECIMAL(5,2) DEFAULT 0.00,
    power_rating DECIMAL(3,2) DEFAULT 0.00,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.fighter_attributes (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    fighter_id TEXT NOT NULL,
    fighter_name TEXT NOT NULL,
    weight_class TEXT NOT NULL,
    attributes JSONB NOT NULL, -- power, speed, stamina, defense, technique, chin, determination, aggression, composure, ringIQ
    fighting_style TEXT NOT NULL,
    signature_moves JSONB DEFAULT '[]'::jsonb,
    record JSONB NOT NULL, -- wins, losses, draws, knockouts
    current_condition JSONB, -- health, energy, cuts, swelling, stamina
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Activity logs table
CREATE TABLE IF NOT EXISTS public.activity_logs (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    activity_data JSONB NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Achievements table
CREATE TABLE IF NOT EXISTS public.achievements (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    achievement_data JSONB NOT NULL,
    unlocked_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_game_saves_user_id ON public.game_saves(user_id);
CREATE INDEX IF NOT EXISTS idx_game_saves_save_name ON public.game_saves(save_name);
CREATE INDEX IF NOT EXISTS idx_characters_user_id ON public.characters(user_id);
CREATE INDEX IF NOT EXISTS idx_inventories_user_id ON public.inventories(user_id);
CREATE INDEX IF NOT EXISTS idx_quests_user_id ON public.quests(user_id);
CREATE INDEX IF NOT EXISTS idx_world_states_user_id ON public.world_states(user_id);
CREATE INDEX IF NOT EXISTS idx_activity_logs_user_id ON public.activity_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_achievements_user_id ON public.achievements(id);

-- Fight simulation indexes
CREATE INDEX IF NOT EXISTS idx_fight_results_user_id ON public.fight_results(user_id);
CREATE INDEX IF NOT EXISTS idx_fight_results_match_id ON public.fight_results(match_id);
CREATE INDEX IF NOT EXISTS idx_round_by_round_fight_id ON public.round_by_round(fight_id);
CREATE INDEX IF NOT EXISTS idx_punch_stats_fight_id ON public.punch_stats(fight_id);
CREATE INDEX IF NOT EXISTS idx_fighter_attributes_user_id ON public.fighter_attributes(user_id);
CREATE INDEX IF NOT EXISTS idx_fighter_attributes_fighter_id ON public.fighter_attributes(fighter_id);

-- Scouting results table
CREATE TABLE IF NOT EXISTS public.scouting_results (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    fight_id UUID REFERENCES public.fight_results(id) ON DELETE CASCADE,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    scouting_params JSONB NOT NULL,
    discovered_prospects JSONB DEFAULT '[]'::jsonb,
    scouting_kpis JSONB NOT NULL,
    trip_summary TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Scouting results indexes
CREATE INDEX IF NOT EXISTS idx_scouting_results_fight_id ON public.scouting_results(fight_id);
CREATE INDEX IF NOT EXISTS idx_scouting_results_user_id ON public.scouting_results(user_id);
CREATE INDEX IF NOT EXISTS idx_scouting_results_created_at ON public.scouting_results(created_at);

-- Scouting results RLS
ALTER TABLE public.scouting_results ENABLE ROW LEVEL SECURITY;

-- Scouting results policies
CREATE POLICY "Users can manage own scouting results" ON public.scouting_results
    FOR ALL USING (auth.uid() = user_id);

-- Enable Row Level Security (RLS)
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.game_saves ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.characters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.world_states ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;

-- Fight simulation RLS
ALTER TABLE public.fight_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.round_by_round ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.punch_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fighter_attributes ENABLE ROW LEVEL SECURITY;

-- RLS Policies
-- Users can only access their own data
CREATE POLICY "Users can view own profile" ON public.users
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.users
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON public.users
    FOR INSERT WITH CHECK (auth.uid() = id);

-- Game saves policies
CREATE POLICY "Users can manage own saves" ON public.game_saves
    FOR ALL USING (auth.uid() = user_id);

-- Characters policies
CREATE POLICY "Users can manage own characters" ON public.characters
    FOR ALL USING (auth.uid() = user_id);

-- Inventories policies
CREATE POLICY "Users can manage own inventories" ON public.inventories
    FOR ALL USING (auth.uid() = user_id);

-- Quests policies
CREATE POLICY "Users can manage own quests" ON public.quests
    FOR ALL USING (auth.uid() = user_id);

-- World states policies
CREATE POLICY "Users can manage own world states" ON public.world_states
    FOR ALL USING (auth.uid() = user_id);

-- Activity logs policies
CREATE POLICY "Users can view own activity logs" ON public.activity_logs
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own activity logs" ON public.activity_logs
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Achievements policies
CREATE POLICY "Users can view own achievements" ON public.achievements
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own achievements" ON public.achievements
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Fight simulation policies
CREATE POLICY "Users can manage own fight results" ON public.fight_results
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own round by round data" ON public.round_by_round
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own punch stats" ON public.punch_stats
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own fighter attributes" ON public.fighter_attributes
    FOR ALL USING (auth.uid() = user_id);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON public.users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_game_saves_updated_at BEFORE UPDATE ON public.game_saves
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_characters_updated_at BEFORE UPDATE ON public.characters
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_inventories_updated_at BEFORE UPDATE ON public.inventories
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_quests_updated_at BEFORE UPDATE ON public.quests
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_world_states_updated_at BEFORE UPDATE ON public.world_states
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_fighter_attributes_updated_at BEFORE UPDATE ON public.fighter_attributes
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert sample data for testing
INSERT INTO public.users (id, email, username, avatar_url) VALUES
    ('00000000-0000-0000-0000-000000000001', 'demo@aberdeenlife.com', 'DemoPlayer', 'https://api.dicebear.com/7.x/avataaars/svg?seed=DemoPlayer')
ON CONFLICT (id) DO NOTHING;

-- Create a function to get user's game data
CREATE OR REPLACE FUNCTION get_user_game_data(user_uuid UUID)
RETURNS TABLE (
    saves JSONB,
    character JSONB,
    inventory JSONB,
    quests JSONB,
    world_state JSONB
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        COALESCE(json_agg(gs.*), '[]'::json) as saves,
        COALESCE(c.character_data, '{}'::json) as character,
        COALESCE(i.inventory_data, '{}'::json) as inventory,
        COALESCE(json_agg(q.*), '[]'::json) as quests,
        COALESCE(ws.world_data, '{}'::json) as world_state
    FROM public.users u
    LEFT JOIN public.game_saves gs ON u.id = gs.user_id
    LEFT JOIN public.characters c ON u.id = c.user_id
    LEFT JOIN public.inventories i ON u.id = i.user_id
    LEFT JOIN public.quests q ON u.id = q.user_id
    LEFT JOIN public.world_states ws ON u.id = ws.user_id
    WHERE u.id = user_uuid
    GROUP BY c.character_data, i.inventory_data, ws.world_data;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Grant necessary permissions
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO anon, authenticated;

-- Create a view for user statistics
CREATE OR REPLACE VIEW user_stats AS
SELECT 
    u.id,
    u.username,
    COUNT(DISTINCT gs.id) as total_saves,
    COUNT(DISTINCT q.id) as total_quests,
    COUNT(DISTINCT a.id) as total_achievements,
    MAX(gs.updated_at) as last_save_time
FROM public.users u
LEFT JOIN public.game_saves gs ON u.id = gs.user_id
LEFT JOIN public.quests q ON u.id = q.user_id
LEFT JOIN public.achievements a ON u.id = a.id
GROUP BY u.id, u.username;

-- Grant access to the view
GRANT SELECT ON user_stats TO anon, authenticated;
