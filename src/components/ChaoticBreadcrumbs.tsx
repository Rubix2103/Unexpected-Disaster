import React from 'react';
import { useLocation } from 'react-router-dom';
import { useChaos } from '../hooks/useChaos';

const ROUTE_LIES: Record<string, { stepText: string; note: string }> = {
  '/': {
    stepText: 'Step 1 of 10 (or 47)',
    note: 'Designer #3: "Make the CTA bigger than the headline."',
  },
  '/login': {
    stepText: 'Step 3 of 2',
    note: 'Manager #1: "Can it look like Windows 98 AND a bank?"',
  },
  '/verification': {
    stepText: 'Step 4 of 5?',
    note: 'Security Team: "Trust nobody, especially the user."',
  },
  '/application': {
    stepText: 'Step 5 of 3',
    note: 'AI Spec: "Ask for their age in hexadecimal."',
  },
  '/payment': {
    stepText: 'Step 7 of 6',
    note: 'Finance Dept: "Charge ₹999, then waive it immediately."',
  },
  '/processing': {
    stepText: 'Step 98% of 99%',
    note: 'Backend Team: "There is no backend. Just vibes."',
  },
  '/certificate': {
    stepText: 'Step 10 of 10 (Survived!)',
    note: 'CEO of Bad Decisions: "Frame this immediately."',
  },
  '/settings': {
    stepText: 'Step ??? (Detour)',
    note: 'Designer #17: "None of these checkboxes do anything."',
  },
};

export const ChaoticBreadcrumbs: React.FC = () => {
  const { pathname } = useLocation();
  const { state } = useChaos();
  const info = ROUTE_LIES[pathname] || ROUTE_LIES['/'];

  return (
    <div
      className="no-print"
      style={{
        background: '#18181b',
        borderBottom: '2px dotted var(--ux-cyan)',
        padding: '6px 18px',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.74rem',
        color: '#e4e4e7',
      }}
    >
      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
        }}
      >
        <span style={{ color: 'var(--ux-green)', fontWeight: 700 }}>
          📍 {state.escapeChaos ? `Current Route: ${pathname}` : info.stepText}
        </span>
        <span style={{ color: 'var(--ux-yellow)', fontStyle: 'italic' }}>
          {info.note}
        </span>
      </div>
    </div>
  );
};
