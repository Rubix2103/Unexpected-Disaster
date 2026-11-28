import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { RotateCcw } from 'lucide-react';
import { useChaos } from '../hooks/useChaos';
import { Certificate } from '../components/Certificate';
import { AchievementSystem } from '../components/AchievementSystem';

export const CertificatePage: React.FC = () => {
  const navigate = useNavigate();
  const { state, setCurrentStage, markCertificateGenerated, resetExperience } = useChaos();

  useEffect(() => {
    setCurrentStage('certificate');
    if (!state.certificateGenerated) {
      markCertificateGenerated();
    }
  }, [setCurrentStage, state.certificateGenerated, markCertificateGenerated]);

  return (
    <div className="ux-container">
      <div className="no-print" style={{ textAlign: 'center', marginBottom: '24px' }}>
        <span className="ux-badge" style={{ background: 'var(--ux-green)', color: '#111' }}>
          STAGE 9 &amp; 10 // SURVIVAL CONFIRMED
        </span>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--ux-yellow)',
            margin: '10px 0 6px 0',
          }}
        >
          YOUR OFFICIAL CERTIFICATE
        </h1>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: '#cbd5e1' }}>
          Beware of decoy download buttons. Only one of them actually respects your time.
        </p>
      </div>

      <Certificate />

      <div className="no-print" style={{ textAlign: 'center', marginTop: '28px' }}>
        <button
          type="button"
          onClick={() => {
            resetExperience();
            navigate('/');
          }}
          style={{
            padding: '10px 18px',
            background: '#222',
            color: '#fff',
            border: '2px solid #ef4444',
            fontFamily: 'var(--font-mono)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <RotateCcw size={16} /> Start Over &amp; Suffer Again
        </button>
      </div>

      <div className="no-print">
        <AchievementSystem />
      </div>
    </div>
  );
};
