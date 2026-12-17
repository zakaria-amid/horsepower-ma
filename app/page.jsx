import { SiteHeader, SiteFooter } from '../components/site/SiteChrome';
import TopCar from '../components/site/TopCar';
import ModelCard from '../components/site/ModelCard';
import CarVisual from '../components/site/CarVisual';
import { getBrands, getModels, getHeroCar } from '../lib/public';

export const revalidate = 300;

export const metadata = {
  title: 'Horsepower.ma — Prix des voitures neuves au Maroc, essais vidéo et comparatifs',
  description:
    'Tous les prix des voitures neuves au Maroc, des essais vidéo en darija, des comparatifs et le classement exclusif prix par cheval.',
  alternates: { canonical: '/' },
};

const DIAL = [
  { n: '01', label: 'Prix du neuf', href: '/neuf', icon: 'M4 7h16M4 12h16M4 17h10' },
  { n: '02', label: 'Essais en darija', href: '/essais', icon: 'M8 5v14l11-7z' },
  { n: '03', label: 'Prix par cheval', href: '/prix-par-cheval', icon: 'M4 18a8 8 0 1 1 16 0M12 18l4-6' },
  { n: '04', label: 'Comparatifs', href: '/comparatifs', icon: 'M7 4v16M17 4v16M3 9h8M13 15h8' },
  { n: '05', label: 'Promos', href: '/promos', icon: 'M20 12l-8 8-8-8V4h8zM8 8h.01' },
];

const POPULAR = ['dacia/sandero', 'dacia/duster', 'renault/clio', 'peugeot/208', 'chery/tiggo-4-cross', 'mg/zs', 'toyota/yaris-cross', 'byd/seagull'];

function pick(list, n) {
  return list.slice(0, n);
}

export default async function HomePage() {
  const [brands, models, heroCar] = await Promise.all([getBrands(), getModels(), getHeroCar()]);

  const withPhoto = models.filter((m) => m.thumb_url);
  const heroModel = withPhoto[0] || null;

  const latest = pick([...models].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)), 6);
  const electrified = pick(
    models.filter((m) => ['Électrique', 'Hybride', 'Hybride rechargeable'].includes(m.fuel)),
    6
  );
  const bySlug = new Map(models.map((m) => [`${m.brand_slug}/${m.slug}`, m]));
  const popular = pick(
    [...POPULAR.map((k) => bySlug.get(k)).filter(Boolean), ...models.filter((m) => !POPULAR.includes(`${m.brand_slug}/${m.slug}`))],
    6
  );

  const types = Object.entries(
    models.reduce((acc, m) => {
      if (m.body_type) acc[m.body_type] = (acc[m.body_type] || 0) + 1;
      return acc;
    }, {})
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);

  return (
    <div className="pub hp-home">
      {/* ---------- HÉROS ---------- */}
      <section className="hp-hero">
        <SiteHeader overlay />
        <div className="hp-hero-stage">
          <div className="hp-hero-frame" aria-hidden="true">
            <span className="hp-hero-word">HORSEPOWER</span>
          </div>
          <span className="hp-side left" aria-hidden="true">
            <i />
            <i />
            <i className="ring" />
            <i />
          </span>
          <span className="hp-side right" aria-hidden="true">
            <i />
            <i />
            <i className="ring" />
            <i />
          </span>
          <div className="hp-hero-car">
            {heroCar ? (
              <a href={`/neuf/${heroCar.brand_slug}/${heroCar.model_slug}`} className="hp-hero-cutout">
                <img src={heroCar.url} alt={`${heroCar.brand_name} ${heroCar.model_name}`} />
                <span className="hp-hero-tag">
                  {heroCar.brand_name} {heroCar.model_name} →
                </span>
              </a>
            ) : (
              <TopCar className="hp-topcar" />
            )}
          </div>
          <div className="hp-hero-copy">
            <h1>Le guide auto du Maroc</h1>
            <p>Prix du neuf, essais vidéo en darija et le classement exclusif prix par cheval : tout pour choisir sa voiture au juste prix.</p>
          </div>
        </div>

        {/* ---------- CADRAN ---------- */}
        <nav className="hp-dial" aria-label="Rubriques principales">
          <div className="hp-dial-ring">
            {DIAL.map((d, i) => (
              <a key={d.n} href={d.href} className={i === 2 ? 'hp-dial-item main' : 'hp-dial-item'} style={{ '--a': `${(i - 2) * 11}deg` }}>
                <span className="hp-dial-n">{d.n}</span>
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={d.icon} />
                </svg>
                <span className="hp-dial-label">{d.label}</span>
              </a>
            ))}
          </div>
        </nav>
      </section>

      <main>
        {/* ---------- DEUX TUILES ---------- */}
        <section className="hp-wrap hp-tiles">
          <a href="/prix-par-cheval" className="hp-tile">
            <span className="hp-tile-art" aria-hidden="true">
              <svg viewBox="0 0 200 120" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M30 100a70 70 0 1 1 140 0" />
                <path d="M100 100l38-46" strokeWidth="4" />
                <circle cx="100" cy="100" r="6" fill="currentColor" />
                <path d="M44 74l8 4M60 50l6 7M100 30v10M140 50l-6 7M156 74l-8 4" />
              </svg>
            </span>
            <span className="hp-tile-title">Combien coûte
              <br />
              un cheval&#160;?
            </span>
            <span className="hp-tile-text">Le prix public divisé par la puissance : le classement le plus simple pour bien acheter.</span>
          </a>
          <a href="/essais" className="hp-tile">
            <span className="hp-tile-art" aria-hidden="true">
              <svg viewBox="0 0 200 120" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="30" y="20" width="140" height="80" rx="8" />
                <path d="M88 44v32l28-16z" fill="currentColor" />
              </svg>
            </span>
            <span className="hp-tile-title">
              · Essayés
              <br />· Filmés
              <br />· Notés
            </span>
            <span className="hp-tile-text">Nos essais vidéo en darija, sans langue de bois, sur les voitures que les Marocains achètent vraiment.</span>
          </a>
        </section>

        {/* ---------- SÉLECTION PAR MARQUE / TYPE ---------- */}
        <section className="hp-wrap hp-select">
          <input type="radio" name="hp-select" id="sel-brands" className="hp-radio" defaultChecked />
          <input type="radio" name="hp-select" id="sel-types" className="hp-radio" />
          <div className="hp-sec-head">
            <h2>
              <b>Choisir</b> sa voiture par
            </h2>
            <div className="hp-pills">
              <label htmlFor="sel-brands">Marques</label>
              <label htmlFor="sel-types">Types</label>
            </div>
          </div>
          <div className="hp-grid4 panel-brands">
            {brands.slice(0, 12).map((b) => (
              <a key={b.slug} href={`/marques/${b.slug}`} className="hp-cell">
                <span className="hp-cell-name">{b.name}</span>
                <span className="hp-cell-sub">
                  {b.model_count} modèle{b.model_count > 1 ? 's' : ''}
                </span>
              </a>
            ))}
          </div>
          <div className="hp-grid4 panel-types">
            {types.map(([type, count]) => (
              <a key={type} href={`/neuf?carrosserie=${encodeURIComponent(type)}`} className="hp-cell">
                <CarVisual alt={type} body={type} sizes="icon" />
                <span className="hp-cell-name small">{type}</span>
                <span className="hp-cell-sub">
                  {count} modèle{count > 1 ? 's' : ''}
                </span>
              </a>
            ))}
          </div>
        </section>

        <div className="hp-ruler" aria-hidden="true" />

        {/* ---------- VOITURES PAR ONGLET ---------- */}
        <section className="hp-wrap hp-cars">
          <input type="radio" name="hp-cars" id="cars-latest" className="hp-radio" />
          <input type="radio" name="hp-cars" id="cars-elec" className="hp-radio" />
          <input type="radio" name="hp-cars" id="cars-pop" className="hp-radio" defaultChecked />
          <div className="hp-sec-head">
            <h2>
              <b>Voitures</b> par
            </h2>
            <div className="hp-pills">
              <label htmlFor="cars-latest">Nouveautés</label>
              <label htmlFor="cars-elec">Électrifiées</label>
              <label htmlFor="cars-pop">Populaires</label>
            </div>
          </div>
          <div className="hp-card-grid panel-latest">
            {latest.map((m) => (
              <ModelCard key={m.id} m={m} />
            ))}
          </div>
          <div className="hp-card-grid panel-elec">
            {electrified.map((m) => (
              <ModelCard key={m.id} m={m} />
            ))}
          </div>
          <div className="hp-card-grid panel-pop">
            {popular.map((m) => (
              <ModelCard key={m.id} m={m} />
            ))}
          </div>
          <a href="/neuf" className="hp-more">
            Voir tout le catalogue →
          </a>
        </section>

        {/* ---------- RESTEZ INFORMÉ ---------- */}
        <section className="hp-wrap">
          <div className="hp-stay">
            <div className="hp-stay-inner">
              <div className="hp-stay-copy">
                <h2>Restez informé</h2>
                <p>Recevez sur WhatsApp les nouveaux prix, les promos et nos essais avant tout le monde.</p>
                <form method="post" action="/api/leads" className="hp-stay-form">
                  <input type="hidden" name="source" value="newsletter" />
                  <input type="hidden" name="prenom" value="Abonné" />
                  <input type="text" name="site_web" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp-hp" />
                  <label htmlFor="stay-phone" className="sr-only">
                    Votre numéro WhatsApp
                  </label>
                  <input id="stay-phone" type="tel" name="telephone" required inputMode="tel" placeholder="Votre numéro WhatsApp" />
                  <button type="submit" aria-label="S'abonner">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </button>
                </form>
              </div>
              <a href="/essais" className="hp-stay-video">
                {heroModel ? <img src={heroModel.thumb_url} alt="" /> : <TopCar className="hp-stay-car" />}
                <span className="hp-play" aria-label="Voir les essais vidéo">
                  <svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8 5v14l11-7z" fill="currentColor" />
                  </svg>
                </span>
              </a>
            </div>
            <span className="hp-stay-notch" aria-hidden="true" />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
