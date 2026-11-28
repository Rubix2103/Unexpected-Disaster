import React, { useState } from 'react';
import { Cookie } from 'lucide-react';
import { useChaos } from '../hooks/useChaos';

export const CookieDisasterBanner: React.FC = () => {
  const { state, addFrustration, showToast } = useChaos();
  const [dismissed, setDismissed] = useState(false);

  if (dismissed || state.escapeChaos || state.completedStages.includes('certificate')) {
    return null;
  }

  return (
    <div
      className="no-print"
      role="region"
      aria-label="Cookie Consent Disaster"
      style={{
        position: 'fixed',
        bottom: '16px',
        left: '16px',
        zIndex: 820,
        maxWidth: '370px',
        width: 'calc(100vw - 32px)',
        background: '#111111',
        color: '#FFFFFF',
        border: '3px solid var(--ux-yellow)',
        boxShadow: '6px 6px 0px var(--ux-pink)',
        padding: '14px',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.76rem',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--ux-yellow)', fontWeight: 800, marginBottom: '6px' }}>
        <Cookie size={16} /> WE VALUE YOUR FRUSTRATION (COOKIES)
      </div>
      <p style={{ margin: '0 0 10px 0', lineHeight: 1.45, color: '#e5e7eb' }}>
        We use 4,096 cookies, 3 of which are oatmeal raisin. Rejecting cookies will still
        judge your browser history.
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
        <button
          type="button"
          onClick={() => {
            setDismissed(true);
            showToast({
              message: 'Accepted 4,096 imaginary cookies. Delicious.',
              type: 'success',
            });
          }}
          style={{
            background: 'var(--ux-green)',
            color: '#111',
            border: '2px solid #fff',
            padding: '5px 10px',
            fontWeight: 800,
          }}
        >
          Accept Even More
        </button>
        <button
          type="button"
          onClick={() => {
            addFrustration(3);
            setDismissed(true);
            showToast({
              message: 'Cookies rejected. We gave you 12 anyway out of spite.',
              type: 'warning',
            });
          }}
          style={{
            background: '#27272a',
            color: '#fff',
            border: '2px solid #71717a',
            padding: '5px 10px',
          }}
        >
          Reject (Useless)
        </button>
      </div>
    </div>
  );
};
