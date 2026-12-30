import { RotateCcw, X } from 'lucide-react';

export function SettingsDrawer({ open, settings, onUpdateSettings, onReset, onClose }) {
  if (!open) return null;

  return (
    <div className="drawer-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Atelier Settings">
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div className="eyebrow">Atelier Preferences</div>
            <h2 className="display-heading" style={{ fontSize: '1.25rem', marginTop: '0.15rem' }}>
              Table Rules
            </h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close settings">
            <X size={18} />
          </button>
        </div>

        <div className="setting-row">
          <div className="setting-label">Deck Scope</div>
          <p className="setting-desc">
            Practice with the full 78-card Rider-Waite-Smith deck or focus on the 22 Major Arcana first.
          </p>
          <div className="segmented-control">
            <button
              type="button"
              className={`segmented-btn ${settings.deckScope === 'full' ? 'active' : ''}`}
              onClick={() => onUpdateSettings({ deckScope: 'full' })}
            >
              Full 78 Cards
            </button>
            <button
              type="button"
              className={`segmented-btn ${settings.deckScope === 'major' ? 'active' : ''}`}
              onClick={() => onUpdateSettings({ deckScope: 'major' })}
            >
              Major Arcana (22)
            </button>
          </div>
        </div>

        <div className="setting-row">
          <div className="setting-label">Reversed Cards</div>
          <p className="setting-desc">
            Allow cards to appear upside down with nuanced shadow/internalized meanings.
          </p>
          <div className="segmented-control">
            <button
              type="button"
              className={`segmented-btn ${settings.reversals ? 'active' : ''}`}
              onClick={() => onUpdateSettings({ reversals: true })}
            >
              Include Reversals
            </button>
            <button
              type="button"
              className={`segmented-btn ${!settings.reversals ? 'active' : ''}`}
              onClick={() => onUpdateSettings({ reversals: false })}
            >
              Upright Only
            </button>
          </div>
        </div>

        <div className="setting-row">
          <div className="setting-label">Study Hints</div>
          <p className="setting-desc">
            Choose whether card keywords appear while you interpret a reading.
          </p>
          <div className="segmented-control">
            <button
              type="button"
              className={`segmented-btn ${settings.hintsMode === 'off' ? 'active' : ''}`}
              onClick={() => onUpdateSettings({ hintsMode: 'off' })}
            >
              Off
            </button>
            <button
              type="button"
              className={`segmented-btn ${settings.hintsMode === 'peek' ? 'active' : ''}`}
              onClick={() => onUpdateSettings({ hintsMode: 'peek' })}
            >
              Peek
            </button>
            <button
              type="button"
              className={`segmented-btn ${settings.hintsMode === 'on' ? 'active' : ''}`}
              onClick={() => onUpdateSettings({ hintsMode: 'on' })}
            >
              Always On
            </button>
          </div>
        </div>

        <div className="setting-row">
          <div className="setting-label">Parlor Sound Effects</div>
          <p className="setting-desc">
            Subtle synthesized paper rustles, quill ticks, and brass chimes.
          </p>
          <div className="segmented-control">
            <button
              type="button"
              className={`segmented-btn ${settings.sound ? 'active' : ''}`}
              onClick={() => onUpdateSettings({ sound: true })}
            >
              On
            </button>
            <button
              type="button"
              className={`segmented-btn ${!settings.sound ? 'active' : ''}`}
              onClick={() => onUpdateSettings({ sound: false })}
            >
              Muted
            </button>
          </div>
        </div>

        <div style={{ marginTop: 'auto', paddingTop: '1rem' }}>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            style={{ width: '100%', color: 'var(--wax)', borderColor: 'rgba(127, 47, 41, 0.35)' }}
            onClick={() => {
              if (window.confirm('Clear all saved readings, card mastery, and chronicle progress?')) {
                onReset();
                onClose();
              }
            }}
          >
            <RotateCcw size={14} /> Reset Atelier Ledger
          </button>
        </div>
      </div>
    </div>
  );
}
