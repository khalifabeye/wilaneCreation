import { useEffect, useState } from 'react'
import './App.css'

const SERVICES = [
  {
    id: '01',
    title: 'Design graphique',
    text: 'Identités visuelles, supports print & digital, contenus qui marquent dès le premier regard.',
  },
  {
    id: '02',
    title: 'Community management',
    text: 'Une voix de marque cohérente, des publications qui engagent, une présence qui convertit.',
  },
  {
    id: '03',
    title: 'Account boost',
    text: 'Stratégies de croissance pour Instagram, TikTok et plus — audience réelle, résultats mesurables.',
  },
  {
    id: '04',
    title: 'Formations',
    text: 'Ateliers pratiques pour maîtriser le design, les réseaux et la croissance organique.',
  },
]

const FORMATIONS = [
  {
    title: 'Design pour réseaux sociaux',
    duration: '1 journée',
    detail: 'Templates, rythme visuel, outils pro.',
  },
  {
    title: 'Community qui convertit',
    duration: '2 demi-journées',
    detail: 'Calendrier éditorial, ton de marque, engagement.',
  },
  {
    title: 'Boost & croissance',
    duration: 'Session intensive',
    detail: 'Algorithmes, hooks, funnel de contenu.',
  },
]

function App() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="page">
      <header className={`nav ${scrolled ? 'nav--solid' : ''}`}>
        <a className="nav__brand" href="#top" onClick={closeMenu}>
          Wilane <span>Creation</span>
        </a>
        <button
          className={`nav__toggle ${menuOpen ? 'is-open' : ''}`}
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
        <nav className={`nav__links ${menuOpen ? 'is-open' : ''}`}>
          <a href="#services" onClick={closeMenu}>
            Services
          </a>
          <a href="#approche" onClick={closeMenu}>
            Approche
          </a>
          <a href="#formations" onClick={closeMenu}>
            Formations
          </a>
          <a className="nav__cta" href="#contact" onClick={closeMenu}>
            Discutons
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero__media" aria-hidden="true">
            <img
              src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=2000&q=80"
              alt=""
            />
            <div className="hero__veil" />
          </div>
          <div className="hero__content">
            <p className="hero__brand reveal">Wilane Creation</p>
            <h1 className="hero__title reveal reveal--delay-1">
              La présence visuelle
              <br />
              qui fait grandir.
            </h1>
            <p className="hero__lead reveal reveal--delay-2">
              Design graphique, community, boost de comptes et formations —
              pour les marques qui veulent être vues, comprises, suivies.
            </p>
            <div className="hero__actions reveal reveal--delay-3">
              <a className="btn btn--primary" href="#contact">
                Lancer un projet
              </a>
              <a className="btn btn--ghost" href="#services">
                Voir les services
              </a>
            </div>
          </div>
          <a className="hero__scroll" href="#services" aria-label="Descendre">
            <span />
          </a>
        </section>

        <section id="services" className="section services">
          <div className="section__intro">
            <p className="eyebrow">Services</p>
            <h2>Quatre leviers. Une direction claire.</h2>
            <p className="section__text">
              Du premier pixel au dernier like — une offre complète pour bâtir
              une image forte et une audience qui engage.
            </p>
          </div>
          <ul className="services__grid">
            {SERVICES.map((service) => (
              <li key={service.id} className="service">
                <span className="service__id">{service.id}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="approche" className="section approach">
          <div className="approach__visual">
            <img
              src="https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1400&q=80"
              alt="Espace de travail créatif avec maquettes et outils de design"
            />
          </div>
          <div className="approach__copy">
            <p className="eyebrow">Approche</p>
            <h2>Créer. Diffuser. Amplifier.</h2>
            <p>
              Chaque projet commence par l’essentiel : qui tu es, à qui tu
              parles, et ce que tu veux faire ressentir. Ensuite, on construit
              le système — visuel, éditorial, croissance — pour que tout
              avance dans le même sens.
            </p>
            <ol className="steps">
              <li>
                <strong>Diagnostiquer</strong>
                <span>Audit de présence et objectifs clairs.</span>
              </li>
              <li>
                <strong>Construire</strong>
                <span>Identité, contenus, calendrier éditorial.</span>
              </li>
              <li>
                <strong>Accélérer</strong>
                <span>Boost, itérations, formations pour autonomie.</span>
              </li>
            </ol>
          </div>
        </section>

        <section id="formations" className="section formations">
          <div className="section__intro">
            <p className="eyebrow">Formations</p>
            <h2>Apprendre à produire. Apprendre à croître.</h2>
            <p className="section__text">
              Des sessions concrètes, orientées résultat — pour toi ou ton
              équipe.
            </p>
          </div>
          <div className="formations__list">
            {FORMATIONS.map((item) => (
              <article key={item.title} className="formation">
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
                <span className="formation__meta">{item.duration}</span>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact">
          <div className="contact__panel">
            <p className="eyebrow">Contact</p>
            <h2>Prêt à faire briller ta marque ?</h2>
            <p>
              Parle-moi de ton projet, de ta communauté ou de la formation dont
              tu as besoin. Réponse rapide, propositions sur-mesure.
            </p>
            <div className="contact__actions">
              <a
                className="btn btn--primary"
                href="mailto:hello@wilanecreation.com"
              >
                hello@wilanecreation.com
              </a>
              <a
                className="btn btn--ghost"
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p className="footer__brand">Wilane Creation</p>
        <p className="footer__note">
          Design · Community · Boost · Formations
        </p>
        <p className="footer__copy">
          © {new Date().getFullYear()} Wilane Creation. Tous droits réservés.
        </p>
      </footer>
    </div>
  )
}

export default App
