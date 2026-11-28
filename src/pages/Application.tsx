import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useChaos } from '../hooks/useChaos';
import { EvilForm } from '../components/EvilForm';

export const Application: React.FC = () => {
  const navigate = useNavigate();
  const { setCurrentStage, completeStage } = useChaos();

  useEffect(() => {
    setCurrentStage('application');
  }, [setCurrentStage]);

  return (
    <div className="ux-container">
      <div style={{ textAlign: 'center', marginBottom: '22px' }}>
        <span className="ux-badge" style={{ background: 'var(--ux-cyan)', color: '#111' }}>
          STAGE 5 // PERSONAL DATA HARVESTING (FAKE)
        </span>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--ux-green)',
            margin: '10px 0 6px 0',
          }}
        >
          CERTIFICATE APPLICATION FORM
        </h1>
        <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: '#e2e8f0' }}>
          Please fill out every field accurately, or inaccurately. We barely validate it anyway.
        </p>
      </div>

      <EvilForm
        onComplete={() => {
          completeStage('application');
          navigate('/payment');
        }}
      />
    </div>
  );
};
