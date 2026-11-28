import React, { useState } from 'react';
import { CreditCard, ShieldCheck } from 'lucide-react';
import { useChaos } from '../hooks/useChaos';
import { ChaosButton } from './ChaosButton';

interface FakePaymentProps {
  onPaid: (method: string) => void;
}

const PAYMENT_OPTIONS = [
  { id: 'regret', label: 'Pay with Regret', feedback: 'Regret accepted. Balance remaining: endless.' },
  { id: 'confidence', label: 'Pay with Confidence', feedback: 'Overdrafted confidence, but we will allow it.' },
  { id: 'nothing', label: 'Pay with Absolutely Nothing', feedback: 'Transaction of ₹0.00 processed at maximum inefficiency.' },
  { id: 'skip', label: 'Skip Payment', feedback: 'Financially responsible choice detected!' },
  { id: 'emotional', label: 'I Already Paid Emotionally', feedback: 'Receipt verified against your frustration meter.' },
];

export const FakePayment: React.FC<FakePaymentProps> = ({ onPaid }) => {
  const { addFrustration, showToast, unlockAchievement, triggerChaosEvent } = useChaos();
  const [selected, setSelected] = useState<string>('nothing');
  const [promoCode, setPromoCode] = useState('');
  const [promoMsg, setPromoMsg] = useState<string | null>(null);

  const handleApplyPromo = () => {
    const code = promoCode.trim().toUpperCase();
    if (!code) {
      setPromoMsg('You applied nothing to ₹0.00. Total remains ₹0.00.');
      return;
    }
    if (code === 'CHAOS') {
      setPromoMsg('Code CHAOS applied: +₹500 Emotional Surcharge (Waived).');
    } else {
      addFrustration(2);
      setPromoMsg(`Code "${code}" rejected: You cannot discount ₹0.00.`);
    }
  };

  const handlePay = (opt: (typeof PAYMENT_OPTIONS)[number]) => {
    if (opt.id === 'skip' || opt.id === 'nothing') {
      unlockAchievement('financially_responsible');
    } else {
      addFrustration(3);
    }
    triggerChaosEvent('payment-success');
    showToast({
      title: 'Mock Billing Department',
      message: opt.feedback,
      type: 'success',
    });
    onPaid(opt.label);
  };

  return (
    <div className="brutal-card" style={{ maxWidth: '580px', margin: '0 auto', padding: '24px' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '3px solid #111',
          paddingBottom: '12px',
          marginBottom: '16px',
        }}
      >
        <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.4rem' }}>
          PAYMENT REQUIRED
        </h2>
        <CreditCard size={28} />
      </div>

      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#555', marginTop: 0 }}>
        NOTE: 100% fake checkout. Do NOT enter real payment details. We don&apos;t even have an input for them.
      </p>

      <div
        style={{
          background: '#111',
          color: '#fff',
          padding: '16px',
          fontFamily: 'var(--font-mono)',
          marginBottom: '18px',
          border: '3px dashed var(--ux-green)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
          <span>Certificate Base Fee:</span>
          <span>₹0.00</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', color: 'var(--ux-yellow)' }}>
          <span>Convenience Fee:</span>
          <span>₹999.00</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', color: 'var(--ux-green)' }}>
          <span>Convenience Fee Waived (out of pity):</span>
          <span>-₹999.00</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', color: 'var(--ux-pink)' }}>
          <span>Emotional Processing Fee:</span>
          <span>₹2.00</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', color: 'var(--ux-cyan)' }}>
          <span>Rounding Error Adjustment:</span>
          <span>-₹2.00</span>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderTop: '2px solid #555',
            paddingTop: '10px',
            fontSize: '1.25rem',
            fontWeight: 800,
            color: 'var(--ux-green)',
          }}
        >
          <span>TOTAL DUE:</span>
          <span>₹0.00</span>
        </div>
      </div>

      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', fontWeight: 800, fontSize: '0.85rem', marginBottom: '4px' }}>
          Promo Code (Pointless)
        </label>
        <div style={{ display: 'flex', gap: '8px' }}>
          <input
            type="text"
            value={promoCode}
            onChange={(e) => setPromoCode(e.target.value)}
            placeholder="Try CHAOS or anything"
            style={{ flex: 1, padding: '8px', border: '3px solid #111', fontFamily: 'var(--font-mono)' }}
          />
          <button
            type="button"
            onClick={handleApplyPromo}
            style={{
              padding: '8px 14px',
              background: 'var(--ux-cyan)',
              border: '3px solid #111',
              fontWeight: 800,
            }}
          >
            Apply
          </button>
        </div>
        {promoMsg && (
          <div style={{ fontSize: '0.78rem', fontFamily: 'var(--font-mono)', color: '#7c2d12', marginTop: '4px' }}>
            {promoMsg}
          </div>
        )}
      </div>

      <div style={{ marginBottom: '18px' }}>
        <div style={{ fontWeight: 800, marginBottom: '8px' }}>Choose a payment method:</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {PAYMENT_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setSelected(opt.id)}
              style={{
                textAlign: 'left',
                padding: '10px 14px',
                border: '3px solid #111',
                background: selected === opt.id ? 'var(--ux-yellow)' : '#f4f4f5',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span>{opt.label}</span>
              {selected === opt.id && <ShieldCheck size={18} />}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'space-between' }}>
        <ChaosButton
          mode="decoy"
          decoyMessage="You tried to tip UX.exe ₹5,000. We declined because we have standards."
          style={{
            padding: '10px 16px',
            background: '#FF00A8',
            color: '#fff',
            border: '3px solid #111',
            fontWeight: 800,
          }}
        >
          Add 500% Tip
        </ChaosButton>

        <button
          type="button"
          onClick={() => {
            addFrustration(4);
            triggerChaosEvent('payment-failure');
          }}
          style={{
            padding: '10px 14px',
            background: '#FF0000',
            color: '#fff',
            border: '3px solid #111',
            fontWeight: 800,
          }}
        >
          Pay with Exposure (Fails)
        </button>

        <ChaosButton
          mode="confirm"
          onAction={() => {
            const chosen =
              PAYMENT_OPTIONS.find((o) => o.id === selected) || PAYMENT_OPTIONS[2];
            handlePay(chosen);
          }}
          style={{
            padding: '12px 22px',
            background: 'var(--ux-green)',
            color: '#111',
            border: '3px solid #111',
            fontWeight: 800,
            fontSize: '1rem',
          }}
        >
          Complete ₹0.00 Payment →
        </ChaosButton>
      </div>
    </div>
  );
};
