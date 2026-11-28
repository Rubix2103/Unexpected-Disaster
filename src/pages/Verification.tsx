import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useChaos } from '../hooks/useChaos';
import { FakeCaptcha } from '../components/FakeCaptcha';

export const Verification: React.FC = () => {
  const navigate = useNavigate();
  const { setCurrentStage, completeStage } = useChaos();

  useEffect(() => {
    setCurrentStage('verification');
  }, [setCurrentStage]);

  return (
    <div className="ux-container">
      <div style={{ textAlign: 'center', marginBottom: '22px' }}>
        <span className="ux-badge" style={{ background: 'var(--ux-pink)', color: '#fff' }}>
          STAGE 4 // HUMANITY AUDIT
        </span>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--ux-yellow)',
            margin: '10px 0 6px 0',
          }}
        >
          PROVE YOU ARE NOT A TOASTER
        </h1>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.88rem', color: '#cbd5e1' }}>
          Complete this scientifically questionable CAPTCHA to unlock the application form.
        </p>
      </div>

      <FakeCaptcha
        onSuccess={() => {
          completeStage('verification');
          navigate('/application');
        }}
      />
    </div>
  );
};
