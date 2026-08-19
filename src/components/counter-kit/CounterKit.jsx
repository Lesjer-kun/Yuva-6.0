import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../../lib/supabaseClient';
import PhraseButton from './PhraseButton';
import VideoPlayer from './VideoPlayer';

const CATEGORIES = ['all', 'hospital', 'bank', 'police', 'general', 'college'];

const CATEGORY_LABELS = {
  all: '📋 All Phrases',
  hospital: '🏥 Hospital',
  bank: '🏦 Bank',
  police: '🚔 Police',
  general: '📋 General',
  college: '🎓 College',
};

export default function CounterKit() {
  const [phrases, setPhrases] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedPhrase, setSelectedPhrase] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch phrases from Supabase
  useEffect(() => {
    async function fetchPhrases() {
      setLoading(true);
      try {
        const { data, error: fetchError } = await supabase
          .from('phrases')
          .select('*')
          .order('category', { ascending: true });

        if (fetchError) throw fetchError;
        setPhrases(data || []);
      } catch (err) {
        console.error('Error fetching phrases:', err);
        setError(err.message);
        // Fallback demo data for when Supabase isn't configured
        setPhrases(DEMO_PHRASES);
      } finally {
        setLoading(false);
      }
    }
    fetchPhrases();
  }, []);

  // Handle phrase tap → open video + log interaction
  const handlePhraseTap = useCallback(async (phrase) => {
    setSelectedPhrase(phrase);

    try {
      // Increment click count
      await supabase
        .from('phrases')
        .update({ click_count: (phrase.click_count || 0) + 1 })
        .eq('id', phrase.id);

      // Log the interaction
      await supabase
        .from('interaction_logs')
        .insert({ phrase_id: phrase.id });

      // Update local state
      setPhrases((prev) =>
        prev.map((p) =>
          p.id === phrase.id
            ? { ...p, click_count: (p.click_count || 0) + 1 }
            : p
        )
      );
    } catch (err) {
      console.warn('Could not log interaction:', err.message);
    }
  }, []);

  // Filter phrases by category
  const filteredPhrases =
    activeCategory === 'all'
      ? phrases
      : phrases.filter((p) => p.category === activeCategory);

  return (
    <div className="animate-fade-in">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
          ISL Counter Kit
        </h1>
        <p className="text-slate-400 text-base max-w-2xl">
          Tap a phrase to play its Indian Sign Language video. Designed for
          reception counters — no interpreter needed.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-8" role="tablist">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            role="tab"
            aria-selected={activeCategory === cat}
            onClick={() => setActiveCategory(cat)}
            className={`filter-tab px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
              activeCategory === cat
                ? 'active'
                : 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
            }`}
            id={`filter-tab-${cat}`}
          >
            {CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>

      {/* Loading State */}
      {loading && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="shimmer h-44 rounded-2xl border border-white/5"
            />
          ))}
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="mb-4 p-4 rounded-xl bg-accent-500/10 border border-accent-500/20">
          <p className="text-sm text-accent-300">
            ⚠️ Using demo data — configure your{' '}
            <code className="bg-white/5 px-1 rounded">.env</code> with
            Supabase credentials to use live data.
          </p>
        </div>
      )}

      {/* Phrase Grid */}
      {!loading && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filteredPhrases.map((phrase, index) => (
            <div
              key={phrase.id}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 60}ms` }}
            >
              <PhraseButton phrase={phrase} onClick={handlePhraseTap} />
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && filteredPhrases.length === 0 && (
        <div className="text-center py-16">
          <p className="text-4xl mb-4">🤷</p>
          <p className="text-slate-400">
            No phrases found for this category.
          </p>
        </div>
      )}

      {/* Video Player Overlay */}
      {selectedPhrase && (
        <VideoPlayer
          phrase={selectedPhrase}
          onClose={() => setSelectedPhrase(null)}
        />
      )}
    </div>
  );
}

// ── Demo fallback data when Supabase isn't configured ──
const DEMO_PHRASES = [
  { id: 'demo-1', text_en: 'Please show your ID card', category: 'general', video_url: '/videos/show-id-card.mp4', click_count: 12 },
  { id: 'demo-2', text_en: 'Please wait for your turn', category: 'general', video_url: '/videos/wait-for-turn.mp4', click_count: 8 },
  { id: 'demo-3', text_en: 'Go to counter number three', category: 'general', video_url: '/videos/go-to-counter-three.mp4', click_count: 5 },
  { id: 'demo-4', text_en: 'Your appointment is confirmed', category: 'hospital', video_url: '/videos/appointment-confirmed.mp4', click_count: 15 },
  { id: 'demo-5', text_en: 'Please take this medicine after food', category: 'hospital', video_url: '/videos/medicine-after-food.mp4', click_count: 3 },
  { id: 'demo-6', text_en: 'The doctor will see you now', category: 'hospital', video_url: '/videos/doctor-will-see-you.mp4', click_count: 9 },
  { id: 'demo-7', text_en: 'Please fill this deposit form', category: 'bank', video_url: '/videos/fill-deposit-form.mp4', click_count: 7 },
  { id: 'demo-8', text_en: 'Your account balance is ready', category: 'bank', video_url: '/videos/account-balance-ready.mp4', click_count: 4 },
  { id: 'demo-9', text_en: 'We need your written statement', category: 'police', video_url: '/videos/written-statement.mp4', click_count: 6 },
  { id: 'demo-10', text_en: 'Please come to the police station tomorrow', category: 'police', video_url: '/videos/come-station-tomorrow.mp4', click_count: 2 },
];
