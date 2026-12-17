const NAV = [
  { href: '/neuf', label: 'Neuf' },
  { href: '/marques', label: 'Marques' },
  { href: '/prix-par-cheval', label: 'Prix / cheval' },
  { href: '/essais', label: 'Essais' },
  { href: '/promos', label: 'Promos' },
];

export function Logo({ light = true }) {
  return (
    <span className={light ? 'hp-logo' : 'hp-logo dark'}>
      <svg viewBox="0 0 28 28" width="26" height="26" aria-hidden="true">
        <path d="M4 20a10 10 0 1 1 20 0" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <path d="M14 18l6-7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <circle cx="14" cy="18" r="2.2" fill="currentColor" />
      </svg>
      HORSEPOWER<small>.ma</small>
    </span>
  );
}

export function SiteHeader({ overlay = false }) {
  return (
    <div className={overlay ? 'hp-top overlay' : 'hp-top'}>
      <header className="hp-header">
        <a href="/" aria-label="horsepower.ma, accueil">
          <Logo />
        </a>
        <nav aria-label="Navigation principale" className="hp-nav">
          {NAV.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="hp-header-actions">
          <a href="/neuf" className="hp-icon-btn" aria-label="Rechercher une voiture">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-4-4" />
            </svg>
          </a>
          <a href="/contact" className="hp-offer-btn">
            Recevoir une offre
          </a>
        </div>
      </header>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="hp-footer">
      <div className="hp-wrap hp-footer-grid">
        <div className="hp-footer-col brand">
          <Logo />
          <p>Tous les prix des voitures neuves au Maroc, nos essais vidéo en darija et le classement prix par cheval.</p>
        </div>
        <nav className="hp-footer-col" aria-label="Liens rapides">
          <h2>Liens rapides</h2>
          <a href="/">Accueil</a>
          <a href="/neuf">Voitures neuves</a>
          <a href="/marques">Marques</a>
          <a href="/prix-par-cheval">Prix / cheval</a>
          <a href="/essais">Essais vidéo</a>
          <a href="/comparatifs">Comparatifs</a>
        </nav>
        <nav className="hp-footer-col" aria-label="Par énergie">
          <h2>Par énergie</h2>
          <a href="/neuf?energie=%C3%89lectrique">Électrique</a>
          <a href="/neuf?energie=Hybride">Hybride</a>
          <a href="/neuf?energie=Hybride%20rechargeable">Hybride rechargeable</a>
          <a href="/neuf?energie=Essence">Essence</a>
          <a href="/neuf?energie=Diesel">Diesel</a>
        </nav>
        <nav className="hp-footer-col" aria-label="Contact">
          <h2>Contact</h2>
          <a href="/contact">Nous écrire</a>
          <a href="/publicite">Publicité &amp; partenariats</a>
          <a href="/promos">Promos du moment</a>
          <a href="/actualites">Actualités</a>
        </nav>
      </div>
      <div className="hp-wrap hp-footer-bottom">
        <span>© 2026 horsepower.ma — Prix publics au Maroc, hors frais d'immatriculation et peinture métallisée.</span>
      </div>
    </footer>
  );
}

export function Breadcrumb({ items }) {
  return (
    <nav aria-label="Fil d'Ariane" className="pub-breadcrumb">
      {items.map((item, i) => (
        <span key={i}>
          {i > 0 && <span aria-hidden="true"> / </span>}
          {item.href ? <a href={item.href}>{item.label}</a> : <span aria-current="page">{item.label}</span>}
        </span>
      ))}
    </nav>
  );
}
