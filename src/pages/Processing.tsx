import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useChaos } from '../hooks/useChaos';
import { FakeLoader } from '../components/FakeLoader';

export const Processing: React.FC = () => {
  const navigate = useNavigate();
  const { setCurrentStage, completeStage, markCertificateGenerated } = useChaos();

  useEffect(() => {
    setCurrentStage('processing');
  }, [setCurrentStage]);

  return (
    <div className="ux-container" style={{ paddingTop: '48px' }}>
      <FakeLoader
        onComplete={() => {
          completeStage('processing');
          markCertificateGenerated();
          navigate('/certificate');
        }}
      />
    </div>
  );
};
