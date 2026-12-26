import React, { useEffect, useState, useCallback } from 'react';
import { ArrowRight } from 'lucide-react';
import { PhoenixEmblem } from './PhoenixEmblem';
import '../styles/intro.css';

const PARTICLES = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: `${(i * 4.5 + 3) % 96}%`,
  size: `${2 + (i % 3) * 1.5}px`,
  duration: `${4.2 + (i % 5) * 0.9}s`,
  delay: `${(i % 7) * 0.35}s`,
  drift: `${(i % 2 === 0 ? 1 : -1) * (12 + (i % 4) * 8)}px`,
  opacity: 0.3 + (i % 4) * 0.14,
}));

export function IntroScreen({ onComplete, reducedMotion = false }) {
  const [exiting, setExiting] = useState(false);

  const systemReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const isReduced = reducedMotion || systemReducedMotion;

  const handleFinish = useCallback(() => {
    if (exiting) return;
    setExiting(true);
    window.setTimeout(() => {
      onComplete();
    }, isReduced ? 150 : 650);
  }, [exiting, onComplete, isReduced]);

  useEffect(() => {
    const autoDuration = isReduced ? 1600 : 3800;
    const timer = window.setTimeout(handleFinish, autoDuration);
    return () => window.clearTimeout(timer);
  }, [handleFinish, isReduced]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleFinish();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleFinish]);

  return (
    <div
      className={`intro-overlay ${exiting ? 'intro-overlay--exiting' : ''} ${
        isReduced ? 'intro-overlay--reduced' : ''
      }`}
      role="dialog"
      aria-label="PHOENIX Introduction"
    >
      <div className="intro-aura" />

      {!isReduced && (
        <div className="intro-particles" aria-hidden="true">
          {PARTICLES.map((p) => (
            <span
              key={p.id}
              className="intro-particle"
              style={{
                left: p.left,
                width: p.size,
                height: p.size,
                '--p-duration': p.duration,
                '--p-delay': p.delay,
                '--p-drift': p.drift,
                '--p-opacity': p.opacity,
              }}
            />
          ))}
        </div>
      )}

      <div className="intro-content">
        <div className="intro-emblem-wrap">
          <PhoenixEmblem size={156} animated={!isReduced} />
        </div>
        <h1 className="intro-title">PHOENIX</h1>
        <div className="intro-divider" />
        <p className="intro-tagline">RISE. ORGANISE. ACHIEVE.</p>
      </div>

      <button
        type="button"
        className="intro-skip-btn"
        onClick={handleFinish}
        aria-label="Skip intro animation"
      >
        <span>{isReduced ? 'Enter' : 'Skip Intro'}</span>
        <ArrowRight size={15} />
      </button>
    </div>
  );
}
