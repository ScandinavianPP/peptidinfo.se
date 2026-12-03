// Wordmarks for sources that Peptidinfo actually cites in its articles.
// Colour wordmarks (not official logo files) – a mention does not imply endorsement.

const SOURCES = [
  { name: 'PubMed', sub: 'National Library of Medicine', url: 'https://pubmed.ncbi.nlm.nih.gov/', color: '#20558a', mark: 'pubmed' },
  { name: 'NIH', sub: 'National Institutes of Health', url: 'https://www.nih.gov/', color: '#20558a', mark: 'nih' },
  { name: 'ClinicalTrials.gov', sub: 'Kliniska prövningar', url: 'https://clinicaltrials.gov/', color: '#205493', mark: 'ct' },
  { name: 'Cochrane', sub: 'Library', url: 'https://www.cochranelibrary.com/', color: '#962d91', mark: 'cochrane' },
  { name: 'Läkemedelsverket', sub: 'Swedish Medical Products Agency', url: 'https://www.lakemedelsverket.se/', color: '#003865', mark: 'lv' },
  { name: 'Tullverket', sub: 'Swedish Customs', url: 'https://www.tullverket.se/', color: '#004b87', mark: 'tull' },
  { name: 'WADA', sub: 'World Anti-Doping Agency', url: 'https://www.wada-ama.org/', color: '#0a2240', mark: 'wada' },
  { name: 'EUR-Lex', sub: 'EU-rätt', url: 'https://eur-lex.europa.eu/', color: '#004494', mark: 'eu' },
  { name: 'EU-domstolen', sub: 'Curia', url: 'https://curia.europa.eu/', color: '#7b1c2e', mark: 'eu' },
  { name: 'ECHA', sub: 'European Chemicals Agency', url: 'https://echa.europa.eu/', color: '#0c5c8c', mark: 'echa' },
  { name: 'Riksdagen', sub: 'Svensk författningssamling', url: 'https://www.riksdagen.se/', color: '#004b7c', mark: 'riksdag' },
  { name: 'FDA', sub: 'U.S. Food & Drug Administration', url: 'https://www.fda.gov/', color: '#007cba', mark: 'fda' },
  { name: 'Br J Sports Med', sub: 'BMJ', url: 'https://bjsm.bmj.com/', color: '#2a6ebb', mark: 'journal' },
  { name: 'J Clin Endocrinol Metab', sub: 'Endocrine Society', url: 'https://academic.oup.com/jcem', color: '#1d4f91', mark: 'journal' },
  { name: 'Int J Mol Sci', sub: 'MDPI', url: 'https://www.mdpi.com/journal/ijms', color: '#4f5671', mark: 'journal' },
  { name: 'Nutrients', sub: 'MDPI', url: 'https://www.mdpi.com/journal/nutrients', color: '#4f5671', mark: 'journal' },
];

function Mark({ type, color }) {
  const p = { width: 30, height: 30, viewBox: '0 0 32 32', 'aria-hidden': true };
  switch (type) {
    case 'pubmed':
      return (<svg {...p}><rect x="2" y="2" width="28" height="28" rx="7" fill={color} /><path d="M10 23V9h6a4.5 4.5 0 0 1 0 9h-6" stroke="#fff" strokeWidth="2.6" fill="none" strokeLinecap="round" /></svg>);
    case 'nih':
      return (<svg {...p}><rect x="2" y="7" width="28" height="18" rx="3" fill={color} /><text x="16" y="20.5" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff" fontFamily="Arial, sans-serif">NIH</text></svg>);
    case 'ct':
      return (<svg {...p}><circle cx="16" cy="16" r="13" fill="none" stroke={color} strokeWidth="2.6" /><path d="M10 16.5l4 4 8-9" stroke={color} strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>);
    case 'cochrane':
      return (<svg {...p}><circle cx="16" cy="16" r="13" fill="none" stroke={color} strokeWidth="2.4" /><path d="M5 16h22M9 10h6M9 22h10M17 8v16" stroke={color} strokeWidth="2.2" strokeLinecap="round" /></svg>);
    case 'lv':
      return (<svg {...p}><rect x="5" y="3" width="22" height="26" rx="4" fill={color} /><path d="M16 9v14M9 16h14" stroke="#fff" strokeWidth="3" strokeLinecap="round" /></svg>);
    case 'tull':
      return (<svg {...p}><path d="M16 3l11 5v7c0 7-5 12-11 14C10 27 5 22 5 15V8z" fill={color} /><path d="M11 15.5l3.5 3.5 6.5-7" stroke="#fff" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>);
    case 'wada':
      return (<svg {...p}><circle cx="16" cy="16" r="13" fill={color} /><path d="M8 12l3 9 3-6 2 6 3-6 2 6 3-9" stroke="#fff" strokeWidth="1.9" fill="none" strokeLinejoin="round" /></svg>);
    case 'fda':
      return (<svg {...p}><rect x="2" y="7" width="28" height="18" rx="3" fill="none" stroke={color} strokeWidth="2.4" /><text x="16" y="20.5" textAnchor="middle" fontSize="10" fontWeight="800" fill={color} fontFamily="Arial, sans-serif">FDA</text></svg>);
    case 'eu':
      return (<svg {...p}><rect x="2" y="5" width="28" height="22" rx="3" fill={color} />{[0,1,2,3,4,5,6,7,8,9,10,11].map((i)=>{const a=i*Math.PI/6;return <circle key={i} cx={16+7*Math.cos(a)} cy={16+7*Math.sin(a)} r="1.3" fill="#ffcc00" />;})}</svg>);
    case 'echa':
      return (<svg {...p}><path d="M12 4h8M13 4v8l-7 13a2 2 0 0 0 1.8 3h16.4a2 2 0 0 0 1.8-3L19 12V4" fill="none" stroke={color} strokeWidth="2.4" strokeLinejoin="round" /><path d="M9 21h14" stroke={color} strokeWidth="2.4" /></svg>);
    case 'riksdag':
      return (<svg {...p}><path d="M4 12L16 5l12 7" fill="none" stroke={color} strokeWidth="2.4" strokeLinejoin="round" /><path d="M7 13v10M12 13v10M20 13v10M25 13v10M4 27h24" stroke={color} strokeWidth="2.4" strokeLinecap="round" /></svg>);
    default:
      return (<svg {...p}><path d="M7 5h13l5 5v17H7z" fill="none" stroke={color} strokeWidth="2.2" strokeLinejoin="round" /><path d="M11 14h10M11 18h10M11 22h6" stroke={color} strokeWidth="2" strokeLinecap="round" /></svg>);
  }
}

function Logo({ s }) {
  return (
    <a className="src-logo" href={s.url} target="_blank" rel="noopener" style={{ '--brand': s.color }} title={s.name}>
      <Mark type={s.mark} color={s.color} />
      <span className="src-logo-text">
        <strong>{s.name}</strong>
        <small>{s.sub}</small>
      </span>
    </a>
  );
}

export default function SourceLogos() {
  return (
    <section className="src-strip" aria-labelledby="src-heading">
      <div className="container">
        <p id="src-heading" className="src-heading">
          Våra artiklar bygger på publicerad forskning och myndighetskällor som:
        </p>
      </div>
      <div className="src-marquee">
        <div className="src-track">
          {[...SOURCES, ...SOURCES].map((s, i) => (
            <span key={i} aria-hidden={i >= SOURCES.length ? 'true' : undefined}>
              <Logo s={s} />
            </span>
          ))}
        </div>
      </div>
      <div className="container">
        <p className="src-note">
          Namnen visas som hänvisning till källor vi citerar och innebär inget samarbete.
          Varje artikel har en egen källförteckning.
        </p>
      </div>
    </section>
  );
}
