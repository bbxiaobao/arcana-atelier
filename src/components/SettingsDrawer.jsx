import { useState } from 'react';
import { RotateCcw, X } from 'lucide-react';

export function SettingsDrawer({ open, settings, onUpdateSettings, onReset, onClose }) {
  const [confirmingReset, setConfirmingReset] = useState(false);

  if (!open) return null;

  const handleClose = () => {
    setConfirmingReset(false);
    onClose();
  };

  return (
    <div className="drawer-backdrop" onClick={handleClose} role="dialog" aria-modal="true" aria-label="Atelier Settings">
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div className="eyebrow">Atelier Preferences</div>
            <h2 className="display-heading" style={{ fontSize: '1.25rem', marginTop: '0.15rem' }}>
              Table Rules
            </h2>
          </div>
          <button type="button" className="icon-btn" onClick={handleClose} aria-label="Close settings">
            <X size={18} />
          </button>
        </div>

        <div className="setting-row">
          <div className="setting-label">Deck Scope</div>
          <p className="setting-desc">
            Draw from the full 78-card Smith-Waite deck or keep things cozy with the 22 Major Arcana.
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
            Allow cards to appear upside down for inward, shifting, or releasing shades of meaning.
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
          <div className="setting-label">Reading Cues</div>
          <p className="setting-desc">
            Keep visual clues tucked behind a Peek button, always visible, or hidden in Salon pulls.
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
            Soft synthesized paper rustles, quill ticks, and brass chimes.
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
          {!confirmingReset ? (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              style={{ width: '100%', color: 'var(--wax)', borderColor: 'rgba(127, 47, 41, 0.35)' }}
              onClick={() => setConfirmingReset(true)}
            >
              <RotateCcw size={14} /> Reset Atelier Ledger
            </button>
          ) : (
            <div className="reset-confirm-box" role="alert">
              <p>
                This clears your saved daily card, journal, card notes, Chronicle choices &amp; traits,
                completed Academy lessons, XP, and table settings on this device.
              </p>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  style={{ flex: 1 }}
                  onClick={() => setConfirmingReset(false)}
                >
                  Keep My Ledger
                </button>
                <button
                  type="button"
                  className="btn btn-sm reset-danger-btn"
                  style={{ flex: 1 }}
                  onClick={() => {
                    onReset();
                    handleClose();
                  }}
                >
                  Clear All
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
