/**
 * Dashboard — Analytics for Counter Kit Usage
 * 
 * Displays:
 * - Total interactions
 * - Most popular phrases
 * - Category breakdown
 * - Click count per phrase
 */

import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabaseClient';

export default function Dashboard() {
  const [phrases, setPhrases] = useState([]);
  const [stats, setStats] = useState({
    totalInteractions: 0,
    mostUsedPhrase: null,
    categoryBreakdown: {},
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  async function fetchDashboardData() {
    setLoading(true);
    try {
      // Fetch phrases ordered by click count
      const { data: phrasesData, error: phrasesError } = await supabase
        .from('phrases')
        .select('*')
        .order('click_count', { ascending: false });

      if (phrasesError) throw phrasesError;

      setPhrases(phrasesData || []);

      // Calculate stats
      if (phrasesData && phrasesData.length > 0) {
        const totalInteractions = phrasesData.reduce(
          (sum, p) => sum + (p.click_count || 0),
          0
        );

        const mostUsedPhrase = phrasesData[0];

        const categoryBreakdown = phrasesData.reduce((acc, p) => {
          acc[p.category] = (acc[p.category] || 0) + (p.click_count || 0);
          return acc;
        }, {});

        setStats({
          totalInteractions,
          mostUsedPhrase,
          categoryBreakdown,
        });
      }
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setError(err.message);
      // Use demo data
      setPhrases(DEMO_PHRASES);
      setStats(DEMO_STATS);
    } finally {
      setLoading(false);
    }
  }

  // Category badge colors
  const getCategoryStyle = (category) => {
    const styles = {
      hospital: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
      bank: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      police: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      general: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
      college: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    };
    return styles[category] || styles.general;
  };

  return (
    <div className="animate-fade-in">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
          Analytics Dashboard
        </h1>
        <p className="text-slate-400 text-base max-w-2xl">
          Real-time insights into Counter Kit usage patterns. Track which ISL
          phrases are most requested.
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-6 p-4 rounded-xl bg-accent-500/10 border border-accent-500/20">
          <p className="text-sm text-accent-300">
            ⚠️ Using demo data — configure your Supabase credentials to see
            live analytics.
          </p>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="shimmer h-32 rounded-2xl border border-white/5"
            />
          ))}
        </div>
      )}

      {/* Stats Cards */}
      {!loading && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Total Interactions */}
            <div className="stat-card group glass-strong p-6 rounded-2xl border border-white/5 hover:border-primary-500/30 transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className="text-3xl">🔢</div>
                <div className="text-2xl font-bold text-white">
                  {stats.totalInteractions}
                </div>
              </div>
              <h3 className="text-slate-400 text-sm font-medium">
                Total Interactions
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Lifetime phrase plays
              </p>
            </div>

            {/* Most Used Phrase */}
            <div className="stat-card group glass-strong p-6 rounded-2xl border border-white/5 hover:border-primary-500/30 transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className="text-3xl">🏆</div>
                <div className="text-2xl font-bold text-white">
                  {stats.mostUsedPhrase?.click_count || 0}
                </div>
              </div>
              <h3 className="text-slate-400 text-sm font-medium mb-1">
                Most Popular Phrase
              </h3>
              <p className="text-xs text-slate-300 truncate">
                {stats.mostUsedPhrase?.text_en || 'N/A'}
              </p>
            </div>

            {/* Category Count */}
            <div className="stat-card group glass-strong p-6 rounded-2xl border border-white/5 hover:border-primary-500/30 transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className="text-3xl">📁</div>
                <div className="text-2xl font-bold text-white">
                  {Object.keys(stats.categoryBreakdown).length}
                </div>
              </div>
              <h3 className="text-slate-400 text-sm font-medium">
                Active Categories
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Phrase collections
              </p>
            </div>
          </div>

          {/* Category Breakdown */}
          <div className="mb-8 glass-strong p-6 rounded-2xl border border-white/5">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <span>📊</span>
              Usage by Category
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {Object.entries(stats.categoryBreakdown).map(([category, count]) => (
                <div
                  key={category}
                  className="p-4 rounded-xl glass-subtle border border-white/5 text-center"
                >
                  <div className={`text-xs font-medium px-2 py-1 rounded-lg mb-2 inline-block ${getCategoryStyle(category)}`}>
                    {category}
                  </div>
                  <div className="text-2xl font-bold text-white">{count}</div>
                  <div className="text-xs text-slate-500">interactions</div>
                </div>
              ))}
            </div>
          </div>

          {/* Phrases Table */}
          <div className="glass-strong rounded-2xl border border-white/5 overflow-hidden">
            <div className="p-6 border-b border-white/5">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <span>📝</span>
                All Phrases
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="text-left p-4 text-sm font-medium text-slate-400">
                      Rank
                    </th>
                    <th className="text-left p-4 text-sm font-medium text-slate-400">
                      Phrase
                    </th>
                    <th className="text-left p-4 text-sm font-medium text-slate-400">
                      Category
                    </th>
                    <th className="text-right p-4 text-sm font-medium text-slate-400">
                      Click Count
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {phrases.map((phrase, index) => (
                    <tr
                      key={phrase.id}
                      className="border-b border-white/5 hover:bg-white/5 transition-colors"
                    >
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          {index === 0 && <span className="text-xl">🥇</span>}
                          {index === 1 && <span className="text-xl">🥈</span>}
                          {index === 2 && <span className="text-xl">🥉</span>}
                          <span className="text-slate-400 font-mono text-sm">
                            #{index + 1}
                          </span>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="text-white text-sm">{phrase.text_en}</span>
                      </td>
                      <td className="p-4">
                        <span
                          className={`text-xs font-medium px-2 py-1 rounded-lg border ${getCategoryStyle(
                            phrase.category
                          )}`}
                        >
                          {phrase.category}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <span className="text-white font-semibold">
                          {phrase.click_count || 0}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Refresh Button */}
          <div className="mt-6 flex justify-center">
            <button
              onClick={fetchDashboardData}
              disabled={loading}
              className="px-6 py-3 rounded-xl font-medium text-white glass-strong hover:bg-white/10 transition-all disabled:opacity-50"
            >
              🔄 Refresh Data
            </button>
          </div>
        </>
      )}
    </div>
  );
}

// ── Demo data for when Supabase isn't configured ──
const DEMO_PHRASES = [
  { id: 'demo-1', text_en: 'Please show your ID card', category: 'general', click_count: 45 },
  { id: 'demo-4', text_en: 'Your appointment is confirmed', category: 'hospital', click_count: 38 },
  { id: 'demo-6', text_en: 'The doctor will see you now', category: 'hospital', click_count: 31 },
  { id: 'demo-7', text_en: 'Please fill this deposit form', category: 'bank', click_count: 28 },
  { id: 'demo-2', text_en: 'Please wait for your turn', category: 'general', click_count: 22 },
  { id: 'demo-9', text_en: 'We need your written statement', category: 'police', click_count: 19 },
  { id: 'demo-3', text_en: 'Go to counter number three', category: 'general', click_count: 15 },
  { id: 'demo-8', text_en: 'Your account balance is ready', category: 'bank', click_count: 12 },
  { id: 'demo-5', text_en: 'Please take this medicine after food', category: 'hospital', click_count: 8 },
  { id: 'demo-10', text_en: 'Please come to the police station tomorrow', category: 'police', click_count: 5 },
];

const DEMO_STATS = {
  totalInteractions: 223,
  mostUsedPhrase: DEMO_PHRASES[0],
  categoryBreakdown: {
    general: 82,
    hospital: 77,
    bank: 40,
    police: 24,
  },
};
