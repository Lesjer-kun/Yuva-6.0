const CATEGORY_STYLES = {
  hospital: {
    bg: 'bg-pink-500/10',
    border: 'border-pink-500/20',
    text: 'text-pink-400',
    icon: '🏥',
    glow: 'hover:shadow-pink-500/20',
  },
  bank: {
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
    text: 'text-emerald-400',
    icon: '🏦',
    glow: 'hover:shadow-emerald-500/20',
  },
  police: {
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
    text: 'text-blue-400',
    icon: '🚔',
    glow: 'hover:shadow-blue-500/20',
  },
  general: {
    bg: 'bg-violet-500/10',
    border: 'border-violet-500/20',
    text: 'text-violet-400',
    icon: '📋',
    glow: 'hover:shadow-violet-500/20',
  },
  college: {
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
    text: 'text-amber-400',
    icon: '🎓',
    glow: 'hover:shadow-amber-500/20',
  },
};

export default function PhraseButton({ phrase, onClick }) {
  const style = CATEGORY_STYLES[phrase.category] || CATEGORY_STYLES.general;

  return (
    <button
      onClick={() => onClick(phrase)}
      className={`phrase-btn group relative flex flex-col items-center gap-3 p-6 rounded-2xl border ${style.bg} ${style.border} ${style.glow} hover:shadow-lg transition-all duration-200 w-full text-center`}
      id={`phrase-btn-${phrase.id}`}
    >
      {/* Category Icon */}
      <div className={`text-3xl mb-1 transition-transform group-hover:scale-110`}>
        {style.icon}
      </div>

      {/* Phrase Text */}
      <p className="text-sm font-semibold text-slate-200 leading-snug">
        {phrase.text_en}
      </p>

      {/* Category Badge */}
      <span
        className={`cat-badge ${style.bg} ${style.text} border ${style.border}`}
      >
        {phrase.category}
      </span>

      {/* Play Indicator */}
      <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="text-xs">▶</span>
      </div>
    </button>
  );
}
