import React from 'react';
import { Download, Printer } from 'lucide-react';
import { useChaos } from '../hooks/useChaos';
import { formatDuration } from '../utils/certificateExporter';
import { getFrustrationLevel } from '../utils/chaosEngine';
import { ChaosButton } from './ChaosButton';

export const Certificate: React.FC = () => {
  const { state, unlockAchievement } = useChaos();
  const level = getFrustrationLevel(state.frustration);

  const name =
    state.userData.fullName?.trim() ||
    state.userData.username?.trim() ||
    'Anonymous Survivor';
  const [snapshot] = React.useState(() => ({
    dateStr: new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }),
    now: Date.now(),
  }));
  const dateStr = snapshot.dateStr;
  const elapsed = formatDuration((state.completedAt || snapshot.now) - state.startedAt);

  const handleRealDownload = () => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth || img.width;
      canvas.height = img.naturalHeight || img.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(img, 0, 0);
      canvas.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'real_certificate_salman.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      }, 'image/png');
    };
    img.src = '/memes/salman_meme.jpg';
    unlockAchievement('ui_survivor');
  };

  const handlePrintPdf = () => {
    unlockAchievement('ui_survivor');
    window.open('https://www.youtube.com/watch?v=dQw4w9WgXcQ', '_blank', 'noopener,noreferrer');
  };

  return (
    <div>
      {/* Chaotic Certificate Card */}
      <div
        style={{
          background: '#FFFBEB',
          color: '#111111',
          border: '10px solid #111111',
          outline: '6px dashed var(--ux-pink)',
          outlineOffset: '-16px',
          padding: '36px 28px',
          maxWidth: '860px',
          margin: '0 auto 24px auto',
          boxShadow: '12px 12px 0px var(--ux-cyan)',
          textAlign: 'center',
          position: 'relative',
        }}
      >
        <div
          style={{
            display: 'inline-block',
            background: '#111111',
            color: 'var(--ux-yellow)',
            fontFamily: 'var(--font-mono)',
            fontWeight: 800,
            padding: '4px 14px',
            fontSize: '0.8rem',
            marginBottom: '12px',
          }}
        >
          UX.EXE // OFFICIAL BUREAUCRACY
        </div>

        <h2
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.6rem, 4vw, 2.5rem)',
            fontWeight: 900,
            margin: '0 0 6px 0',
          }}
        >
          CERTIFICATE OF DIGITAL EXISTENCE
        </h2>

        <p
          style={{
            fontFamily: 'var(--font-chaos)',
            color: 'var(--ux-purple)',
            fontStyle: 'italic',
            margin: '0 0 22px 0',
          }}
        >
          &quot;The interface worked as intended. Unfortunately.&quot;
        </p>

        <p style={{ fontSize: '1.05rem', margin: '0 0 10px 0' }}>
          This certificate is hereby awarded to
        </p>

        <div
          style={{
            background: 'var(--ux-cyan)',
            border: '4px solid #111111',
            padding: '14px 20px',
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.5rem, 3.5vw, 2.3rem)',
            fontWeight: 900,
            margin: '0 auto 18px auto',
            maxWidth: '620px',
          }}
        >
          {name}
        </div>

        <p style={{ maxWidth: '640px', margin: '0 auto 22px auto', lineHeight: 1.55 }}>
          for successfully surviving the <strong>UX.exe</strong> interface, enduring
          unnecessary popups, and proving questionable biological &amp; emotional existence
          on the internet.
        </p>

        {/* Stats Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
            gap: '10px',
            background: '#111111',
            color: '#FFFFFF',
            border: '4px solid var(--ux-orange)',
            padding: '16px',
            fontFamily: 'var(--font-mono)',
            marginBottom: '26px',
          }}
        >
          <div>
            <div style={{ fontSize: '0.7rem', color: 'var(--ux-green)' }}>FRUSTRATION SCORE</div>
            <div style={{ fontWeight: 800 }}>
              {state.frustration} ({level.label})
            </div>
          </div>
          <div>
            <div style={{ fontSize: '0.7rem', color: 'var(--ux-green)' }}>TOTAL CLICKS</div>
            <div style={{ fontWeight: 800 }}>{state.clicks}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.7rem', color: 'var(--ux-green)' }}>FAILED ATTEMPTS</div>
            <div style={{ fontWeight: 800 }}>{state.failedAttempts}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.7rem', color: 'var(--ux-green)' }}>TIME SPENT</div>
            <div style={{ fontWeight: 800 }}>{elapsed}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.7rem', color: 'var(--ux-green)' }}>ACHIEVEMENTS</div>
            <div style={{ fontWeight: 800 }}>{state.achievements.length} unlocked</div>
          </div>
          <div>
            <div style={{ fontSize: '0.7rem', color: 'var(--ux-green)' }}>CERTIFICATE ID</div>
            <div style={{ fontWeight: 800 }}>{state.certificateId}</div>
          </div>
        </div>

        {/* Footer Seal + Date + Signature */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '20px',
            paddingTop: '10px',
          }}
        >
          {/* Seal */}
          <div
            style={{
              width: '110px',
              height: '110px',
              borderRadius: '50%',
              background: 'var(--ux-pink)',
              border: '4px solid #111111',
              outline: '3px dashed var(--ux-yellow)',
              outlineOffset: '-8px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontFamily: 'var(--font-mono)',
              transform: 'rotate(-8deg)',
              margin: '0 auto',
            }}
          >
            <span style={{ fontSize: '0.65rem', fontWeight: 700 }}>CERTIFIED</span>
            <span style={{ fontFamily: 'var(--font-display)', color: 'var(--ux-yellow)', fontSize: '0.85rem' }}>
              DISASTER
            </span>
            <span style={{ fontSize: '0.6rem' }}>UX.EXE SEAL</span>
          </div>

          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', margin: '0 auto' }}>
            <div style={{ fontWeight: 800 }}>ISSUED: {dateStr}</div>
            <div style={{ fontSize: '0.72rem', color: '#666' }}>
              Valid until your next browser refresh.
            </div>
          </div>

          <div style={{ margin: '0 auto', minWidth: '220px' }}>
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontWeight: 700,
                fontSize: '1.3rem',
                color: 'var(--ux-purple)',
                borderBottom: '2px solid #111111',
                paddingBottom: '4px',
                marginBottom: '4px',
              }}
            >
              C. E. O. Bad Decisions
            </div>
            <div style={{ fontSize: '0.75rem', fontWeight: 700 }}>
              Chief Executive Officer of Bad Decisions
            </div>
          </div>
        </div>
      </div>

      {/* Download Actions (including a Decoy!) */}
      <div
        className="no-print"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '14px',
        }}
      >
        <ChaosButton
          mode="decoy"
          decoyMessage="Haha! That was the decoy download button. Try the one next to it."
          style={{
            padding: '14px 22px',
            background: '#FF00A8',
            color: '#FFFFFF',
            border: '4px solid #111111',
            fontWeight: 900,
            fontSize: '1rem',
            boxShadow: '5px 5px 0px #FFFF00',
          }}
        >
          DOWNLOAD CERTIFICATE (FAKE)
        </ChaosButton>

        <button
          type="button"
          onClick={handleRealDownload}
          style={{
            padding: '14px 24px',
            background: 'var(--ux-green)',
            color: '#111111',
            border: '4px solid #111111',
            fontWeight: 900,
            fontSize: '1rem',
            boxShadow: '5px 5px 0px #00FFFF',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <Download size={20} /> Download Real PNG Certificate
        </button>

        <button
          type="button"
          onClick={handlePrintPdf}
          style={{
            padding: '14px 20px',
            background: '#FFFFFF',
            color: '#111111',
            border: '4px solid #111111',
            fontWeight: 800,
            fontSize: '0.95rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <Printer size={18} /> Print / Save PDF
        </button>
      </div>
    </div>
  );
};
