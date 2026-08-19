import { useEffect, useRef } from 'react';

export default function VideoPlayer({ phrase, onClose }) {
  const videoRef = useRef(null);

  useEffect(() => {
    // Close on Escape key
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  // Prevent body scroll when overlay is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <div className="video-overlay" onClick={onClose} id="video-player-overlay">
      <div
        className="video-overlay-content"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          aria-label="Close video"
          id="video-close-btn"
        >
          ✕
        </button>

        {/* Video Player */}
        <div className="aspect-video bg-black">
          <video
            ref={videoRef}
            src={phrase.video_url}
            className="w-full h-full object-contain"
            controls
            autoPlay
            playsInline
            onError={() => {
              // For prototype: show a placeholder if video doesn't exist
              if (videoRef.current) {
                videoRef.current.poster = '';
              }
            }}
          >
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Phrase Info */}
        <div className="p-5">
          <p className="text-lg font-semibold text-white mb-2">
            {phrase.text_en}
          </p>
          <div className="flex items-center gap-3">
            <span className="cat-badge bg-primary-500/10 text-primary-300 border border-primary-500/20">
              {phrase.category}
            </span>
            <span className="text-xs text-slate-500">
              ISL Video • GodSign Counter Kit
            </span>
          </div>

          {/* Prototype Notice */}
          <div className="mt-4 p-3 rounded-xl bg-accent-500/5 border border-accent-500/10">
            <p className="text-xs text-accent-300/80">
              🎬 Prototype Mode — In production, verified ISL interpreter
              videos will play here. The video URL points to:{' '}
              <code className="text-accent-400 bg-white/5 px-1 rounded">
                {phrase.video_url}
              </code>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
