import CarVisual from './CarVisual';
import { money } from '../../lib/public';

export default function ModelCard({ m }) {
  const href = `/neuf/${m.brand_slug}/${m.slug}`;
  const title = `${m.brand_name} ${m.name}`;
  return (
    <article className="hp-card">
      <a href={href} className="hp-card-link" aria-label={`${title} : voir la fiche`}>
        <CarVisual src={m.thumb_url} alt={title} body={m.body_type} credit={m.credit} />
        <span className="hp-card-brand">{m.brand_name}</span>
        <span className="hp-card-model">{m.name}</span>
        <span className="hp-card-specs">
          <span>
            <b>Prix :</b> {m.min_price ? `Dès ${money(m.min_price)}` : 'Bientôt'}
          </span>
          <span>
            <b>Type :</b> {m.body_type || '—'}
          </span>
          <span>
            <b>Énergie :</b> {m.fuel || '—'}
          </span>
        </span>
        <span className="hp-card-btn">Voir la fiche</span>
      </a>
    </article>
  );
}
