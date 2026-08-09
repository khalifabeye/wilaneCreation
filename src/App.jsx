import { useEffect, useRef, useState } from 'react'
import './App.css'

const SERVICES = [
  {
    id: '01',
    title: 'Design graphique',
    text: 'Identités visuelles, supports print & digital, contenus qui marquent dès le premier regard.',
    tone: 'lime',
  },
  {
    id: '02',
    title: 'Community management',
    text: 'Une voix de marque cohérente, des publications qui engagent, une présence qui convertit.',
    tone: 'cyan',
  },
  {
    id: '03',
    title: 'Account boost',
    text: 'Stratégies de croissance pour Instagram, TikTok et plus. Audience réelle, résultats mesurables.',
    tone: 'hot',
  },
  {
    id: '04',
    title: 'Formations',
    text: 'Ateliers pratiques pour maîtriser le design, les réseaux et la croissance organique.',
    tone: 'amber',
  },
]

const WORKS = [
  {
    title: 'Nova Brand System',
    tag: 'Identité',
    tone: 'lime',
    image:
      'https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Pulse Social Engine',
    tag: 'Community',
    tone: 'cyan',
    image:
      'https://images.unsplash.com/photo-1611162617474-5b21e11e480f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Orbit Growth Drop',
    tag: 'Boost',
    tone: 'hot',
    image:
      'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Studio Lab Sessions',
    tag: 'Formation',
    tone: 'amber',
    image:
      'https://images.unsplash.com/photo-1626785774573-4b7993143464?auto=format&fit=crop&w=1200&q=80',
  },
]

const FORMATIONS = [
  {
    title: 'Design pour réseaux sociaux',
    duration: '1 journée',
    detail: 'Templates, rythme visuel, outils pro.',
    tone: 'lime',
  },
  {
    title: 'Community qui convertit',
    duration: '2 demi-journées',
    detail: 'Calendrier éditorial, ton de marque, engagement.',
    tone: 'cyan',
  },
  {
    title: 'Boost & croissance',
    duration: 'Session intensive',
    detail: 'Algorithmes, hooks, funnel de contenu.',
    tone: 'hot',
  },
]

const MARQUEE_A = [
  'Identité',
  'Visuel',
  'Community',
  'Boost',
  'Formation',
  'Storytelling',
  'DA',
  'Croissance',
]

const MARQUEE_B = [
  'Brand',
  'Motion',
  'Content',
  'Viral',
  'Workshop',
  'Art direction',
  'Presence',
  'Impact',
]

function useInView() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.18 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return [ref, visible]
}

function Reveal({ children, className = '', delay = 0 }) {
  const [ref, visible] = useInView()
  return (
    <div
      ref={ref}
      className={`reveal-block ${visible ? 'is-in' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}ms` }}
    >
      {children}
    </div>
  )
}

function App() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [progress, setProgress] = useState(0)
  const [cursor, setCursor] = useState({ x: 0, y: 0, active: false })
  const [blob, setBlob] = useState({ x: 50, y: 40 })
  const pageRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0)
    }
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

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return undefined

    let frame = 0
    const onMove = (event) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        setCursor({ x: event.clientX, y: event.clientY, active: true })
        setBlob({
          x: (event.clientX / window.innerWidth) * 100,
          y: (event.clientY / window.innerHeight) * 100,
        })
      })
    }
    const onLeave = () => setCursor((c) => ({ ...c, active: false }))

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="page" ref={pageRef}>
      <div className="grain" aria-hidden="true" />
      <div
        className="progress"
        style={{ transform: `scaleX(${progress / 100})` }}
        aria-hidden="true"
      />
      <div
        className={`cursor ${cursor.active ? 'is-on' : ''}`}
        style={{ transform: `translate(${cursor.x}px, ${cursor.y}px)` }}
        aria-hidden="true"
      />
      <div
        className="aurora"
        style={{
          background: `
            radial-gradient(circle at ${blob.x}% ${blob.y}%, rgba(200,245,66,0.22), transparent 28%),
            radial-gradient(circle at ${100 - blob.x}% ${blob.y + 10}%, rgba(61,231,255,0.16), transparent 30%),
            radial-gradient(circle at ${blob.x - 10}% ${100 - blob.y}%, rgba(255,77,109,0.14), transparent 32%)
          `,
        }}
        aria-hidden="true"
      />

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
          <a href="#work" onClick={closeMenu}>
            Work
          </a>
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
            <div className="hero__chroma" />
            <div className="hero__frame" />
            <span className="hero__slash hero__slash--a" />
            <span className="hero__slash hero__slash--b" />
            <span className="hero__blob hero__blob--lime" />
            <span className="hero__blob hero__blob--hot" />
            <span className="hero__blob hero__blob--cyan" />
          </div>

          <div className="hero__content">
            <p className="hero__brand reveal">
              <span className="hero__brand-line glitch" data-text="Wilane">
                Wilane
              </span>
              <span className="hero__brand-line hero__brand-line--accent glitch" data-text="Creation">
                Creation
              </span>
            </p>
            <h1 className="hero__title reveal reveal--delay-1">
              La présence visuelle
              <br />
              qui fait <em>grandir</em>.
            </h1>
            <p className="hero__lead reveal reveal--delay-2">
              Design graphique, community, boost de comptes et formations.
              Pour les marques qui veulent être vues, comprises, suivies.
            </p>
            <div className="hero__actions reveal reveal--delay-3">
              <a className="btn btn--primary" href="#contact">
                Lancer un projet
              </a>
              <a className="btn btn--ghost" href="#work">
                Voir le work
              </a>
            </div>
          </div>

          <div className="hero__chips reveal reveal--delay-3" aria-hidden="true">
            <span className="chip chip--lime">DA</span>
            <span className="chip chip--cyan">Social</span>
            <span className="chip chip--hot">Boost</span>
          </div>

          <p className="hero__aside reveal reveal--delay-2" aria-hidden="true">
            portfolio / studio
          </p>

          <a className="hero__scroll" href="#work" aria-label="Descendre">
            <span />
          </a>
        </section>

        <div className="marquee marquee--lime" aria-hidden="true">
          <div className="marquee__track">
            {[...MARQUEE_A, ...MARQUEE_A].map((word, i) => (
              <span key={`a-${word}-${i}`}>
                {word}
                <i>*</i>
              </span>
            ))}
          </div>
        </div>
        <div className="marquee marquee--cyan marquee--reverse" aria-hidden="true">
          <div className="marquee__track">
            {[...MARQUEE_B, ...MARQUEE_B].map((word, i) => (
              <span key={`b-${word}-${i}`}>
                {word}
                <i>/</i>
              </span>
            ))}
          </div>
        </div>

        <section id="work" className="section work">
          <Reveal className="section__intro">
            <p className="eyebrow">Selected work</p>
            <h2>
              Des pièces qui
              <span className="title-accent title-accent--hot"> claquent</span>
              <span className="title-accent title-accent--cyan"> à l’écran.</span>
            </h2>
            <p className="section__text">
              Un aperçu du style : direction artistique, contenus sociaux et
              systèmes de croissance pensés pour marquer.
            </p>
          </Reveal>

          <div className="work__grid">
            {WORKS.map((item, index) => (
              <Reveal key={item.title} delay={index * 90}>
                <a className={`work-card work-card--${item.tone}`} href="#contact">
                  <div className="work-card__media">
                    <img src={item.image} alt="" />
                    <span className="work-card__shine" />
                  </div>
                  <div className="work-card__meta">
                    <span>{item.tag}</span>
                    <h3>{item.title}</h3>
                  </div>
                  <span className="work-card__index">0{index + 1}</span>
                </a>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="color-band" aria-hidden="true">
          <div className="color-band__item color-band__item--lime">Signal</div>
          <div className="color-band__item color-band__item--cyan">Pulse</div>
          <div className="color-band__item color-band__item--hot">Impact</div>
          <div className="color-band__item color-band__item--amber">Heat</div>
        </section>

        <section id="services" className="section services">
          <Reveal className="section__intro">
            <p className="eyebrow">Services</p>
            <h2>
              Quatre leviers.
              <span className="title-accent"> Une direction claire.</span>
            </h2>
            <p className="section__text">
              Du premier pixel au dernier like. Une offre complète pour bâtir
              une image forte et une audience qui engage.
            </p>
          </Reveal>
          <ul className="services__grid">
            {SERVICES.map((service, index) => (
              <Reveal key={service.id} delay={index * 70} className="service-wrap">
                <li className={`service service--${service.tone}`}>
                  <span className="service__watermark" aria-hidden="true">
                    {service.id}
                  </span>
                  <span className="service__id">{service.id}</span>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <span className="service__orbit" aria-hidden="true" />
                </li>
              </Reveal>
            ))}
          </ul>
        </section>

        <section id="approche" className="section approach">
          <Reveal className="approach__visual">
            <div className="approach__cut">
              <img
                src="https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1400&q=80"
                alt="Espace de travail créatif avec maquettes et outils de design"
              />
            </div>
            <span className="approach__stamp" aria-hidden="true">
              WC
            </span>
            <span className="approach__tag approach__tag--cyan">process</span>
            <span className="approach__tag approach__tag--hot">craft</span>
          </Reveal>
          <Reveal className="approach__copy" delay={120}>
            <p className="eyebrow">Approche</p>
            <h2>
              Créer.
              <br />
              Diffuser.
              <br />
              <span className="title-accent title-accent--hot">Amplifier.</span>
            </h2>
            <p>
              Chaque projet commence par l’essentiel : qui tu es, à qui tu
              parles, et ce que tu veux faire ressentir. Ensuite on construit le
              système (visuel, éditorial, croissance) pour que tout avance dans
              le même sens.
            </p>
            <ol className="steps">
              <li className="steps__item--lime">
                <span className="steps__num">01</span>
                <div>
                  <strong>Diagnostiquer</strong>
                  <span>Audit de présence et objectifs clairs.</span>
                </div>
              </li>
              <li className="steps__item--cyan">
                <span className="steps__num">02</span>
                <div>
                  <strong>Construire</strong>
                  <span>Identité, contenus, calendrier éditorial.</span>
                </div>
              </li>
              <li className="steps__item--hot">
                <span className="steps__num">03</span>
                <div>
                  <strong>Accélérer</strong>
                  <span>Boost, itérations, formations pour autonomie.</span>
                </div>
              </li>
            </ol>
          </Reveal>
        </section>

        <section id="formations" className="section formations">
          <div className="formations__head">
            <Reveal className="section__intro">
              <p className="eyebrow">Formations</p>
              <h2>
                Apprendre à produire.
                <span className="title-accent title-accent--amber">
                  {' '}
                  Apprendre à croître.
                </span>
              </h2>
              <p className="section__text">
                Des sessions concrètes, orientées résultat. Pour toi ou ton
                équipe.
              </p>
            </Reveal>
            <p className="formations__rotate" aria-hidden="true">
              learn / make / grow
            </p>
          </div>
          <div className="formations__list">
            {FORMATIONS.map((item, index) => (
              <Reveal key={item.title} delay={index * 80}>
                <article className={`formation formation--${item.tone}`}>
                  <span className="formation__index">0{index + 1}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>
                  <span className="formation__meta">{item.duration}</span>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact">
          <Reveal>
            <div className="contact__panel">
              <span className="contact__orb contact__orb--lime" aria-hidden="true" />
              <span className="contact__orb contact__orb--hot" aria-hidden="true" />
              <span className="contact__orb contact__orb--cyan" aria-hidden="true" />
              <p className="eyebrow">Contact</p>
              <h2>
                Prêt à faire
                <br />
                <span className="title-accent">briller</span>{' '}
                <span className="title-accent title-accent--hot">ta marque ?</span>
              </h2>
              <p>
                Parle-moi de ton projet, de ta communauté ou de la formation dont
                tu as besoin. Réponse rapide, propositions sur mesure.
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
          </Reveal>
        </section>
      </main>

      <footer className="footer">
        <p className="footer__brand">
          Wilane <span>Creation</span>
        </p>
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
