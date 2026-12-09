import { ResourceMaterial, WallpaperAsset } from '../types';
import { triggerBlobDownload } from './fontLoader';

export async function downloadWallpaperAsset(wp: WallpaperAsset): Promise<void> {
  if (wp.imageUrl) {
    const res = await fetch(wp.imageUrl);
    const blob = await res.blob();
    triggerBlobDownload(blob, wp.fileName);
    return;
  }

  const width = wp.aspect === '9:16' ? 1440 : 3840;
  const height = wp.aspect === '9:16' ? 2560 : 2160;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const theme = wp.proceduralTheme ?? {
    bg1: '#050508',
    bg2: '#1a0b2e',
    accent: '#a855f7',
    pattern: 'horizon',
  };

  // Base gradient
  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, theme.bg1);
  grad.addColorStop(0.55, theme.bg2);
  grad.addColorStop(1, '#040407');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Subtle ambient glow
  const radial = ctx.createRadialGradient(width * 0.5, height * 0.44, 40, width * 0.5, height * 0.44, width * 0.55);
  radial.addColorStop(0, `${theme.accent}44`);
  radial.addColorStop(0.5, `${theme.accent}12`);
  radial.addColorStop(1, 'transparent');
  ctx.fillStyle = radial;
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  if (theme.pattern === 'rings') {
    ctx.strokeStyle = 'rgba(212, 212, 226, 0.22)';
    for (let i = 1; i <= 7; i++) {
      ctx.lineWidth = i % 2 === 0 ? 3 : 1.5;
      ctx.beginPath();
      ctx.arc(width / 2, height * 0.46, i * (width * 0.09), 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (theme.pattern === 'grid') {
    ctx.strokeStyle = 'rgba(212, 212, 226, 0.08)';
    ctx.lineWidth = 2;
    const step = 120;
    for (let x = 0; x < width; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
  } else if (theme.pattern === 'monolith') {
    const monoGrad = ctx.createLinearGradient(width * 0.35, height * 0.15, width * 0.65, height * 0.85);
    monoGrad.addColorStop(0, 'rgba(228, 228, 236, 0.18)');
    monoGrad.addColorStop(0.5, 'rgba(16, 16, 24, 0.92)');
    monoGrad.addColorStop(1, 'rgba(168, 85, 247, 0.28)');
    ctx.fillStyle = monoGrad;
    ctx.strokeStyle = 'rgba(212, 212, 226, 0.35)';
    ctx.lineWidth = 4;
    ctx.fillRect(width * 0.34, height * 0.18, width * 0.32, height * 0.64);
    ctx.strokeRect(width * 0.34, height * 0.18, width * 0.32, height * 0.64);
  } else {
    // Horizon lines
    ctx.strokeStyle = 'rgba(192, 132, 252, 0.3)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, height * 0.56);
    ctx.bezierCurveTo(width * 0.3, height * 0.48, width * 0.7, height * 0.64, width, height * 0.52);
    ctx.stroke();
  }
  ctx.restore();

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (blob) {
    triggerBlobDownload(blob, wp.fileName);
  }
}

export async function downloadResourceMaterial(mat: ResourceMaterial): Promise<void> {
  if (mat.imageUrl) {
    const res = await fetch(mat.imageUrl);
    const blob = await res.blob();
    triggerBlobDownload(blob, mat.downloadFileName);
    return;
  }

  if (mat.generatorPreset === 'lut') {
    const xmpContent = `<x:xmpmeta xmlns:x="adobe:ns:meta/" x:xmptk="Adobe XMP Core 7.0-c000 1.000000, 0000/00/00-00:00:00">
 <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
  <rdf:Description rdf:about=""
    xmlns:crs="http://ns.adobe.com/camera-raw-settings/1.0/"
    crs:PresetType="Normal"
    crs:Name="RIEFX Obsidian Silver Mood"
    crs:Version="15.0"
    crs:Contrast2012="+18"
    crs:Highlights2012="-22"
    crs:Shadows2012="+12"
    crs:Whites2012="+8"
    crs:Blacks2012="-16"
    crs:Clarity2012="+14"
    crs:Dehaze="+8"
    crs:Vibrance="-12"
    crs:Saturation="-18"
    crs:SplitToningShadowHue="270"
    crs:SplitToningShadowSaturation="14"
    crs:SplitToningHighlightHue="220"
    crs:SplitToningHighlightSaturation="6"
    crs:HasSettings="True">
  </rdf:Description>
 </rdf:RDF>
</x:xmpmeta>`;
    const blob = new Blob([xmpContent], { type: 'application/rdf+xml;charset=utf-8' });
    triggerBlobDownload(blob, mat.downloadFileName);
    return;
  }

  if (mat.generatorPreset === 'logo') {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <linearGradient id="silver" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="50%" stop-color="#C4C4D0"/>
      <stop offset="100%" stop-color="#6B7280"/>
    </linearGradient>
    <linearGradient id="violet" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#C084FC"/>
      <stop offset="100%" stop-color="#7E22CE"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="96" fill="#06060A"/>
  <rect x="24" y="24" width="464" height="464" rx="76" fill="none" stroke="url(#violet)" stroke-width="4" opacity="0.7"/>
  <path d="M148 392V120h128c56 0 96 36 96 86 0 40-26 70-66 80l74 106h-74l-64-96h-32v96h-62zm62-150h60c24 0 40-14 40-36s-16-36-40-36h-60v72z" fill="url(#silver)"/>
</svg>`;
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    triggerBlobDownload(blob, mat.downloadFileName);
    return;
  }

  // Generate genuine 4K PNG overlays (Viewfinder HUD, Green Screen Matte, Wedding Border, Intro Slate)
  const canvas = document.createElement('canvas');
  canvas.width = mat.generatorPreset === 'wedding' ? 1500 : 1920;
  canvas.height = mat.generatorPreset === 'wedding' ? 2000 : 1080;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  if (mat.generatorPreset === 'greenscreen') {
    ctx.fillStyle = '#00FF00';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    // Tracking markers
    ctx.strokeStyle = '#003300';
    ctx.lineWidth = 4;
    const pts = [
      [140, 140],
      [canvas.width - 140, 140],
      [140, canvas.height - 140],
      [canvas.width - 140, canvas.height - 140],
    ];
    for (const [x, y] of pts) {
      ctx.beginPath();
      ctx.moveTo(x - 24, y);
      ctx.lineTo(x + 24, y);
      ctx.moveTo(x, y - 24);
      ctx.lineTo(x, y + 24);
      ctx.stroke();
    }
    // Lower-third matte box
    ctx.fillStyle = '#09090F';
    ctx.fillRect(120, canvas.height - 230, 720, 120);
    ctx.fillStyle = '#A855F7';
    ctx.fillRect(120, canvas.height - 230, 12, 120);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 42px sans-serif';
    ctx.fillText('RIEFX TITLE PLACEHOLDER', 160, canvas.height - 155);
  } else if (mat.generatorPreset === 'wedding') {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#D4D4DC';
    ctx.lineWidth = 8;
    ctx.strokeRect(64, 64, canvas.width - 128, canvas.height - 128);
    ctx.strokeStyle = '#A855F7';
    ctx.lineWidth = 3;
    ctx.strokeRect(92, 92, canvas.width - 184, canvas.height - 184);
  } else if (mat.generatorPreset === 'intro') {
    ctx.fillStyle = '#050508';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = 'rgba(212,212,226,0.28)';
    ctx.lineWidth = 3;
    ctx.strokeRect(80, 80, canvas.width - 160, canvas.height - 160);
    ctx.fillStyle = '#E4E4EC';
    ctx.font = 'bold 92px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('RIEFX STUDIO', canvas.width / 2, canvas.height / 2);
  } else {
    // Transparent HUD viewfinder PNG
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#E4E4EC';
    ctx.lineWidth = 4;
    const m = 72;
    const len = 90;
    // 4 corner brackets
    ctx.beginPath();
    ctx.moveTo(m, m + len); ctx.lineTo(m, m); ctx.lineTo(m + len, m);
    ctx.moveTo(canvas.width - m - len, m); ctx.lineTo(canvas.width - m, m); ctx.lineTo(canvas.width - m, m + len);
    ctx.moveTo(m, canvas.height - m - len); ctx.lineTo(m, canvas.height - m); ctx.lineTo(m + len, canvas.height - m);
    ctx.moveTo(canvas.width - m - len, canvas.height - m); ctx.lineTo(canvas.width - m, canvas.height - m); ctx.lineTo(canvas.width - m, canvas.height - m - len);
    ctx.stroke();

    // Center reticle
    ctx.strokeStyle = 'rgba(168, 85, 247, 0.85)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(canvas.width / 2, canvas.height / 2, 42, 0, Math.PI * 2);
    ctx.stroke();
  }

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (blob) {
    triggerBlobDownload(blob, mat.downloadFileName);
  }
}
