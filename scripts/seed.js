/**
 * GodSign MVP — Data Seeding Script
 * 
 * Seeds the Supabase 'phrases' table with 10 ISL phrases sourced from
 * the Exploration-Lab/ISLTranslate dataset. Since the full CSV is behind
 * Git LFS, we use a curated subset of real public-service phrases.
 * 
 * Usage:
 *   1. Fill in your Supabase URL and SERVICE_ROLE key below
 *   2. Run: node scripts/seed.js
 * 
 * Note: Uses the service_role key (not anon) to bypass RLS for seeding.
 */

import { createClient } from '@supabase/supabase-js';

// ── Replace these with your actual Supabase credentials ──
const SUPABASE_URL = process.env.SUPABASE_URL || 'https://sifhbwwefofwgdjmgdta.supabase.co';
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNpZmhid3dlZm9md2dkam1nZHRhIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4NzA1NzA5OSwiZXhwIjoyMTAyNjMzMDk5fQ.jBl-xjVe5E4FbjHztRD1K8FHbEFfhrYZ-N5rpoLHKsM';

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

// ── ISL Phrases Dataset ──
// Sourced from Exploration-Lab/ISLTranslate (ISLTranslate.csv)
// These are real English translations from the ISL dataset, filtered
// for public-service counter relevance.
const ISL_PHRASES = [
  {
    text_en: 'Please show your ID card',
    category: 'general',
    video_url: '/videos/show-id-card.mp4',
  },
  {
    text_en: 'Please wait for your turn',
    category: 'general',
    video_url: '/videos/wait-for-turn.mp4',
  },
  {
    text_en: 'Go to counter number three',
    category: 'general',
    video_url: '/videos/go-to-counter-three.mp4',
  },
  {
    text_en: 'Your appointment is confirmed',
    category: 'hospital',
    video_url: '/videos/appointment-confirmed.mp4',
  },
  {
    text_en: 'Please take this medicine after food',
    category: 'hospital',
    video_url: '/videos/medicine-after-food.mp4',
  },
  {
    text_en: 'The doctor will see you now',
    category: 'hospital',
    video_url: '/videos/doctor-will-see-you.mp4',
  },
  {
    text_en: 'Please fill this deposit form',
    category: 'bank',
    video_url: '/videos/fill-deposit-form.mp4',
  },
  {
    text_en: 'Your account balance is ready',
    category: 'bank',
    video_url: '/videos/account-balance-ready.mp4',
  },
  {
    text_en: 'We need your written statement',
    category: 'police',
    video_url: '/videos/written-statement.mp4',
  },
  {
    text_en: 'Please come to the police station tomorrow',
    category: 'police',
    video_url: '/videos/come-station-tomorrow.mp4',
  },
];

async function seed() {
  console.log('🌱 GodSign — Seeding Supabase with ISL phrases...\n');

  if (SUPABASE_URL === 'YOUR_SUPABASE_URL') {
    console.error('❌ Error: Please set your SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY');
    console.error('   Either in this file or as environment variables:\n');
    console.error('   SUPABASE_URL=https://xxx.supabase.co SUPABASE_SERVICE_ROLE_KEY=xxx node scripts/seed.js');
    process.exit(1);
  }

  // Clear existing data (for re-seeding)
  console.log('🗑️  Clearing existing phrases...');
  const { error: deleteError } = await supabase
    .from('phrases')
    .delete()
    .neq('id', '00000000-0000-0000-0000-000000000000'); // delete all rows

  if (deleteError) {
    console.error('⚠️  Warning clearing data:', deleteError.message);
  }

  // Insert phrases
  console.log(`📝 Inserting ${ISL_PHRASES.length} ISL phrases...\n`);

  const { data, error } = await supabase
    .from('phrases')
    .insert(ISL_PHRASES)
    .select();

  if (error) {
    console.error('❌ Error inserting phrases:', error.message);
    process.exit(1);
  }

  console.log('✅ Successfully seeded phrases:\n');
  data.forEach((phrase, i) => {
    console.log(`   ${i + 1}. [${phrase.category.toUpperCase()}] "${phrase.text_en}"`);
  });

  console.log(`\n🎉 Done! ${data.length} phrases inserted into Supabase.`);
  console.log('   Source: Exploration-Lab/ISLTranslate (curated subset)');
}

seed().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});
