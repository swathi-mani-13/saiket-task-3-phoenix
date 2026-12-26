import React, { useState } from 'react';
import { Sparkles, Trash2 } from 'lucide-react';

export function SettingsView({
  settings,
  onUpdateSettings,
  onReplayIntro,
  onRequestClearCompleted,
  completedCount,
}) {
  const [nameInput, setNameInput] = useState(settings.userName || 'Achiever');

  const handleSaveName = (e) => {
    e.preventDefault();
    const cleaned = nameInput.trim() || 'Achiever';
    setNameInput(cleaned);
    onUpdateSettings({ ...settings, userName: cleaned });
  };

  return (
    <section className="settings-grid" aria-label="Application Settings">
      <div className="settings-card">
        <h2 className="settings-card-title">Profile Personalization</h2>
        <p className="settings-card-desc">
          Customize the display name shown in your PHOENIX dashboard greeting.
        </p>
        <form onSubmit={handleSaveName} style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <input
            type="text"
            className="form-control"
            style={{ flex: 1, minWidth: 180 }}
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="Your name"
            aria-label="Display name"
            maxLength={40}
          />
          <button type="submit" className="btn btn-gold">
            Update Name
          </button>
        </form>
      </div>

      <div className="settings-card">
        <h2 className="settings-card-title">Cinematic Experience & Accessibility</h2>
        <p className="settings-card-desc">
          Control intro animations and motion preferences.
        </p>

        <div className="settings-toggle-row">
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Reduced Motion</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted-grey)' }}>
              Simplify intro particles and transitions
            </div>
          </div>
          <input
            type="checkbox"
            checked={settings.reducedMotion}
            onChange={(e) =>
              onUpdateSettings({ ...settings, reducedMotion: e.target.checked })
            }
            aria-label="Toggle reduced motion"
            style={{ width: 18, height: 18, accentColor: 'var(--gold-highlight)', cursor: 'pointer' }}
          />
        </div>

        <div>
          <button type="button" className="btn btn-secondary" onClick={onReplayIntro}>
            <Sparkles size={16} />
            <span>Replay Cinematic Intro</span>
          </button>
        </div>
      </div>

      <div className="settings-card">
        <h2 className="settings-card-title">Workspace Maintenance</h2>
        <p className="settings-card-desc">
          Clear finished items from your board. All data is stored locally in your browser.
        </p>
        <div>
          <button
            type="button"
            className="btn btn-danger"
            disabled={completedCount === 0}
            onClick={onRequestClearCompleted}
          >
            <Trash2 size={16} />
            <span>Clear Completed Tasks ({completedCount})</span>
          </button>
        </div>
      </div>
    </section>
  );
}
