import React from 'react';

/** 莱昂尼达黄昏：平涂剪影海报，只出现在选目标页顶部 */
const Palm: React.FC<{ x: number; y: number; s: number; flip?: boolean }> = ({ x, y, s, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-3 0C-1 -40 4 -74 14 -104L19 -102C11 -72 7 -40 6 0Z" />
    <path d="M16 -104C2 -122 -20 -124 -38 -108C-22 -112 -4 -110 16 -100Z" />
    <path d="M16 -104C-2 -110 -22 -100 -30 -78C-16 -92 0 -98 16 -100Z" />
    <path d="M16 -104C6 -128 -8 -138 -26 -138C-10 -130 4 -118 14 -102Z" />
    <path d="M16 -104C20 -128 36 -140 54 -138C38 -130 26 -118 18 -102Z" />
    <path d="M16 -104C32 -120 54 -120 68 -104C52 -110 34 -108 16 -100Z" />
    <path d="M16 -104C34 -108 52 -96 56 -74C46 -90 32 -98 16 -100Z" />
  </g>
);

export const DuskScene: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 1440 260" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden>
    <defs>
      <linearGradient id="dusk-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#4b2a63" />
        <stop offset="0.42" stopColor="#c8457c" />
        <stop offset="0.72" stopColor="#ff7f5c" />
        <stop offset="1" stopColor="#ffc06a" />
      </linearGradient>
    </defs>
    <rect width="1440" height="260" fill="url(#dusk-sky)" />
    <circle cx="1010" cy="172" r="74" fill="#ffe3a0" />
    <g fill="#f0647c" opacity="0.55">
      <path d="M120 74H430L400 82H180Z" />
      <path d="M560 46H860L820 53H640Z" />
      <path d="M1080 88H1400L1350 96H1140Z" />
      <path d="M700 108H930L900 114H760Z" />
    </g>
    {/* 远景天际线 */}
    <path
      fill="#a63a6e"
      d="M0 210V176H60V160H104V182H150V142H190V130H206V142H222V186H290V164H338V190H400V150H436V120H448V104H452V120H468V150H492V188H560V168H620V192H700V158H744V178H800V194H1160V170H1196V146H1240V178H1290V156H1336V184H1390V168H1440V210Z"
    />
    {/* 近景 */}
    <path
      fill="#57285f"
      d="M0 226V200H86V186H140V206H214V178H262V168H300V204H372V190H430V208H520V182H574V206H650V196H700V212H1130V198H1190V184H1250V206H1320V190H1376V204H1440V226Z"
    />
    <rect y="218" width="1440" height="42" fill="#2a1a35" />
    <g fill="#ffb06a" opacity="0.75">
      <rect x="944" y="222" width="132" height="3" />
      <rect x="962" y="230" width="96" height="3" />
      <rect x="982" y="238" width="58" height="3" />
    </g>
    <g fill="#15131b">
      <path d="M0 260V246C240 236 420 250 640 244C900 238 1180 252 1440 240V260Z" />
      <Palm x={1250} y={252} s={1.25} />
      <Palm x={1318} y={252} s={0.92} flip />
      <Palm x={1398} y={250} s={1.5} flip />
      <Palm x={806} y={252} s={0.7} />
    </g>
  </svg>
);
