// Schematic drawings for projects without a public screenshot. They never imitate a real capture.
const drawings = {
  ppe: <><path d="M60 60V35h25m150 0h25v25M60 140v25h25m150 0h25v-25" strokeWidth="2" /><circle cx="160" cy="75" r="24" /><path d="M118 150v-22c0-36 84-36 84 0v22M143 111l17 39 17-39M130 66h60" /><path className="scan-line" d="M75 95h170" strokeOpacity=".6" /></>,
  requests: <><path d="M36 58h40l14 14v70H36Zm40 0v14h14M46 90h34M46 104h34M46 118h20" strokeWidth="1.5" /><path d="M90 100h28m28 0h26m28 0h32" strokeDasharray="4 4" /><circle cx="132" cy="100" r="14" /><path d="M127 100h10M132 95v10" /><circle cx="186" cy="100" r="14" /><path d="M186 86V56h46M186 114v30h46" strokeOpacity=".55" /><path d="M232 50h22v12h-22Zm0 88h22v12h-22Z" strokeOpacity=".55" /><circle cx="252" cy="100" r="20" strokeWidth="2" /><path d="m243 100 6 6 12-13" strokeWidth="2" /></>,
  finance: <><rect x="122" y="20" width="76" height="160" rx="11" strokeWidth="2" /><path d="M148 30h24" /><path d="M134 88V70m13 18V58m13 30V66m13 22V48m13 40V62" strokeWidth="5" strokeOpacity=".65" /><path d="M134 106h30m14 0h8M134 124h22m22 0h8M134 142h36m8 0h8M134 160h18m26 0h8" /><path d="M34 62h62v34H60l-10 10V96H34Z" /><path d="M44 74h34M44 84h22M100 79h16m-6-6 6 6-6 6" /><rect x="232" y="94" width="42" height="34" rx="4" strokeWidth="1.5" /><path d="M241 94V82c0-16 24-16 24 0v12M253 107v9" strokeWidth="1.5" /><path d="M204 111h22" strokeDasharray="4 4" /></>,
  subtitles: <><rect x="62" y="24" width="196" height="112" rx="5" strokeWidth="1.5" /><path d="m150 56 22 13-22 13Z" /><rect x="80" y="106" width="34" height="14" rx="2" strokeOpacity=".55" /><rect x="120" y="106" width="22" height="14" rx="2" strokeOpacity=".55" /><rect x="148" y="103" width="44" height="20" rx="2" strokeWidth="2" fill="currentColor" fillOpacity=".25" /><rect x="198" y="106" width="42" height="14" rx="2" strokeOpacity=".55" /><path d="M170 123v24M62 168h196" strokeOpacity=".55" /><path d="M170 147H70v14" strokeOpacity=".55" /><circle cx="70" cy="168" r="5" fill="currentColor" /><circle cx="94" cy="168" r="5" /><circle cx="140" cy="168" r="5" /><circle cx="226" cy="168" r="5" /></>,
};

export default function ProjectVisual({ type, t }) {
  const [title, note] = t.visuals[type];
  const grid = `visual-grid-${type}`;
  return <div className="research-visual"><svg viewBox="0 0 320 200" fill="none" stroke="currentColor" aria-hidden="true">
    <defs><pattern id={grid} width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" strokeOpacity=".13" /></pattern></defs>
    <rect width="320" height="200" fill={`url(#${grid})`} stroke="none" />
    {drawings[type]}
  </svg><span className="mono">{title}</span><small>{note}</small></div>;
}
