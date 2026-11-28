import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useChaos } from '../hooks/useChaos';
import { FakePayment } from '../components/FakePayment';

export const Payment: React.FC = () => {
  const navigate = useNavigate();
  const { setCurrentStage, completeStage, updateUserData } = useChaos();

  useEffect(() => {
    setCurrentStage('payment');
  }, [setCurrentStage]);

  return (
    <div className="ux-container">
      <div style={{ textAlign: 'center', marginBottom: '22px' }}>
        <span className="ux-badge" style={{ background: 'var(--ux-orange)', color: '#111' }}>
          STAGE 7 // ZERO-RUPEE CHECKOUT
        </span>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--ux-pink)',
            margin: '10px 0 6px 0',
          }}
        >
          EMOTIONAL BILLING GATEWAY
        </h1>
      </div>

      <FakePayment
        onPaid={(method) => {
          updateUserData({ paymentMethod: method });
          completeStage('payment');
          navigate('/processing');
        }}
      />
    </div>
  );
};
