import Link from 'next/link';
import { PARTNERS } from '../lib/partners';

export default function PartnerBox() {
  return (
    <aside className="partner-box" aria-label="Partnerlänkar">
      <div className="partner-box-head">
        <span className="partner-label">Partnerlänkar</span>
        <h3>Var hittar man produkterna?</h3>
        <p>
          Peptidinfo samarbetar med butiker i Norden och Europa. Länkarna nedan är
          partnerlänkar – de påverkar inte vad vi skriver i våra artiklar.{' '}
          <Link href="/redaktionell-policy#samarbeten">Läs mer om våra samarbeten</Link>.
        </p>
      </div>
      <ul className="partner-list">
        {PARTNERS.map((p) => (
          <li key={p.url}>
            <a href={p.url} target="_blank" rel="sponsored noopener">
              <span className="partner-flag" aria-hidden="true">{p.flag}</span>
              <span>
                <strong>{p.country}</strong>
                <small>{p.url.replace('https://', '')}</small>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="partner-note">
        Kontrollera alltid vilka regler som gäller i ditt land innan du köper. Informationen
        på Peptidinfo är inte medicinsk rådgivning.
      </p>
    </aside>
  );
}
