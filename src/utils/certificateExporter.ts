import type { ChaosState } from '../types/chaos';
import { getFrustrationLevel } from './chaosEngine';

export function formatDuration(ms: number): string {
  const totalSec = Math.max(1, Math.floor(ms / 1000));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
}

export function downloadCertificatePng(state: ChaosState): void {
  const canvas = document.createElement('canvas');
  canvas.width = 1600;
  canvas.height = 1120;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const name = state.userData.fullName?.trim() || state.userData.username?.trim() || 'Anonymous Survivor';
  const dateStr = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const elapsed = formatDuration((state.completedAt || Date.now()) - state.startedAt);
  const level = getFrustrationLevel(state.frustration);

  // Chaotic off-white parchment background with subtle grid
  ctx.fillStyle = '#FFFBEB';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = 'rgba(255, 0, 168, 0.08)';
  ctx.lineWidth = 2;
  for (let x = 0; x < canvas.width; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }
  for (let y = 0; y < canvas.height; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }

  // Conflicting outer borders
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 18;
  ctx.strokeRect(28, 28, canvas.width - 56, canvas.height - 56);

  ctx.strokeStyle = '#FF00A8';
  ctx.lineWidth = 8;
  ctx.setLineDash([24, 12]);
  ctx.strokeRect(52, 52, canvas.width - 104, canvas.height - 104);
  ctx.setLineDash([]);

  ctx.strokeStyle = '#39FF14';
  ctx.lineWidth = 4;
  ctx.strokeRect(68, 68, canvas.width - 136, canvas.height - 136);

  // Header badge
  ctx.fillStyle = '#111111';
  ctx.fillRect(580, 95, 440, 48);
  ctx.fillStyle = '#FFFF00';
  ctx.font = 'bold 22px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('UX.EXE // OFFICIAL BUREAUCRACY', 800, 127);

  // Title
  ctx.fillStyle = '#111111';
  ctx.font = '900 58px "Playfair Display", Georgia, serif';
  ctx.fillText('CERTIFICATE OF DIGITAL EXISTENCE', 800, 220);

  // Subtitle
  ctx.fillStyle = '#8A2BE2';
  ctx.font = 'italic 24px "Comic Neue", cursive, sans-serif';
  ctx.fillText('"The interface worked as intended. Unfortunately."', 800, 265);

  // Body text
  ctx.fillStyle = '#222222';
  ctx.font = '26px "Inter", sans-serif';
  ctx.fillText('This certificate is hereby awarded to', 800, 345);

  // Recipient Name Banner
  ctx.fillStyle = '#00FFFF';
  ctx.fillRect(280, 375, 1040, 100);
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 5;
  ctx.strokeRect(280, 375, 1040, 100);

  ctx.fillStyle = '#111111';
  ctx.font = 'bold 54px "Playfair Display", Georgia, serif';
  ctx.fillText(name.slice(0, 34), 800, 442);

  // Award description
  ctx.fillStyle = '#111111';
  ctx.font = '25px "Inter", sans-serif';
  ctx.fillText('for successfully surviving the UX.exe interface, resisting unnecessary popups,', 800, 530);
  ctx.fillText('and proving questionable biological & emotional existence on the internet.', 800, 568);

  // Stats Box
  ctx.fillStyle = '#111111';
  ctx.fillRect(160, 620, 1280, 180);
  ctx.strokeStyle = '#FF6A00';
  ctx.lineWidth = 5;
  ctx.strokeRect(160, 620, 1280, 180);

  const stats = [
    { label: 'FRUSTRATION SCORE', value: `${state.frustration} (${level.label})` },
    { label: 'TOTAL CLICKS', value: `${state.clicks}` },
    { label: 'FAILED ATTEMPTS', value: `${state.failedAttempts}` },
    { label: 'TIME SUFFERED', value: elapsed },
    { label: 'ACHIEVEMENTS', value: `${state.achievements.length} unlocked` },
    { label: 'CERTIFICATE ID', value: state.certificateId },
  ];

  stats.forEach((st, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const x = 370 + col * 430;
    const y = 675 + row * 78;
    ctx.fillStyle = '#39FF14';
    ctx.font = 'bold 16px "JetBrains Mono", monospace';
    ctx.fillText(st.label, x, y);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 23px "JetBrains Mono", monospace';
    ctx.fillText(st.value.slice(0, 28), x, y + 30);
  });

  // Official Seal (bottom left)
  ctx.save();
  ctx.translate(290, 945);
  ctx.rotate(-0.12);
  ctx.beginPath();
  ctx.arc(0, 0, 82, 0, Math.PI * 2);
  ctx.fillStyle = '#FF00A8';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#111111';
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, 66, 0, Math.PI * 2);
  ctx.strokeStyle = '#FFFF00';
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 6]);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 16px "JetBrains Mono", monospace';
  ctx.fillText('CERTIFIED', 0, -14);
  ctx.fillStyle = '#FFFF00';
  ctx.font = 'bold 20px "Bungee", sans-serif';
  ctx.fillText('DISASTER', 0, 12);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '13px "JetBrains Mono", monospace';
  ctx.fillText('UX.EXE SEAL', 0, 36);
  ctx.restore();

  // Date (bottom center)
  ctx.fillStyle = '#111111';
  ctx.font = 'bold 20px "JetBrains Mono", monospace';
  ctx.fillText(`ISSUED: ${dateStr}`, 800, 935);
  ctx.fillStyle = '#666666';
  ctx.font = '15px "JetBrains Mono", monospace';
  ctx.fillText('Valid for 0 seconds or until next browser refresh.', 800, 968);

  // Signature (bottom right)
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(1060, 930);
  ctx.lineTo(1420, 930);
  ctx.stroke();

  ctx.fillStyle = '#8A2BE2';
  ctx.font = 'italic bold 30px "Playfair Display", Georgia, serif';
  ctx.fillText('C. E. O. Bad Decisions', 1240, 912);

  ctx.fillStyle = '#111111';
  ctx.font = 'bold 15px "Inter", sans-serif';
  ctx.fillText('Chief Executive Officer of Bad Decisions', 1240, 960);

  const link = document.createElement('a');
  link.download = `UX-exe-Certificate-${state.certificateId}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
