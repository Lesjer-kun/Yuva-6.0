-- ============================================================
-- GodSign MVP — Supabase SQL Schema
-- Run this in the Supabase SQL Editor (Dashboard → SQL Editor)
-- ============================================================

-- 1. Phrases Table
-- Stores ISL phrase data with video URLs and click counts
CREATE TABLE IF NOT EXISTS phrases (
  id          uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  text_en     text NOT NULL,
  category    text NOT NULL CHECK (category IN ('hospital', 'bank', 'police', 'general', 'college')),
  video_url   text NOT NULL,
  click_count integer DEFAULT 0,
  created_at  timestamptz DEFAULT now()
);

-- Index for fast category filtering and ordering by popularity
CREATE INDEX IF NOT EXISTS idx_phrases_category ON phrases (category);
CREATE INDEX IF NOT EXISTS idx_phrases_click_count ON phrases (click_count DESC);

-- 2. Interaction Logs Table
-- Granular log of every phrase interaction for analytics
CREATE TABLE IF NOT EXISTS interaction_logs (
  id            uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  phrase_id     uuid NOT NULL REFERENCES phrases(id) ON DELETE CASCADE,
  interacted_at timestamptz DEFAULT now()
);

-- Index for time-range queries on the dashboard
CREATE INDEX IF NOT EXISTS idx_interaction_logs_time ON interaction_logs (interacted_at DESC);
CREATE INDEX IF NOT EXISTS idx_interaction_logs_phrase ON interaction_logs (phrase_id);

-- ============================================================
-- Row Level Security (RLS) Policies
-- Prototype-level: allows anonymous read + update for counters
-- ============================================================

-- Enable RLS on both tables
ALTER TABLE phrases ENABLE ROW LEVEL SECURITY;
ALTER TABLE interaction_logs ENABLE ROW LEVEL SECURITY;

-- Phrases: anyone can read
CREATE POLICY "Allow public read on phrases"
  ON phrases FOR SELECT
  USING (true);

-- Phrases: anyone can update click_count (for the counter increment)
CREATE POLICY "Allow public update click_count"
  ON phrases FOR UPDATE
  USING (true)
  WITH CHECK (true);

-- Phrases: anyone can insert (for seeding script)
CREATE POLICY "Allow public insert on phrases"
  ON phrases FOR INSERT
  WITH CHECK (true);

-- Interaction Logs: anyone can insert (logging clicks)
CREATE POLICY "Allow public insert on interaction_logs"
  ON interaction_logs FOR INSERT
  WITH CHECK (true);

-- Interaction Logs: anyone can read (for dashboard)
CREATE POLICY "Allow public read on interaction_logs"
  ON interaction_logs FOR SELECT
  USING (true);
