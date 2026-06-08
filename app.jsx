/* 8B-Studio — app */
const { useState, useEffect, useRef } = React;

/* reveal-on-scroll — persistent rAF loop (robust across environments) */
function useReveal() {
  useEffect(() => {
    let raf;
    function check() {
      const vh = window.innerHeight;
      const todo = document.querySelectorAll('.reveal:not(.in)');
      todo.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.9 && r.bottom > -40) el.classList.add('in');
      });
      raf = requestAnimationFrame(check);
    }
    raf = requestAnimationFrame(check);
    return () => cancelAnimationFrame(raf);
  }, []);
}

const NAV = ['Work', 'Services', 'Studio', 'Contact'];

function Nav() {
  return (
    <div className="nav">
      <div className="nav-pill">
        <a href="#top" className="brand">
          <span className="mark">8B</span>
          <span>8B&#8209;STUDIO</span>
        </a>
        <ul className="nav-links">
          {NAV.map((n) => <li key={n}><a href={'#' + n.toLowerCase()}>{n}</a></li>)}
        </ul>
        <a href="#contact" className="btn">Start a project <span className="arr">&#8599;</span></a>
      </div>
    </div>
  );
}

function Hero({ headline }) {
  const lines = headline;
  return (
    <header className="hero wrap" id="top">
      <div className="hero-top">
        <span className="eyebrow">3D &middot; Motion &middot; Design</span>
        <p className="rt mono">Independent studio crafting kinetic identities &amp; product worlds for brands that move.</p>
      </div>
      <h1>
        <span className="ln">{lines[0]}</span>
        <span className="ln mid">{lines[1]}</span>
        <span className="ln">{lines[2]}</span>
      </h1>
      <div className="dash" style={{ marginTop: 38 }}></div>
      <div className="hero-foot">
        <span className="tagline">We build worlds that move.</span>
        <span className="scrollhint"><span className="dot"></span> Scroll to explore</span>
      </div>
    </header>
  );
}

/* ---- Showcase: the dock where the 3D model "catches" ---- */
function Showcase() {
  return (
    <section className="block showcase" id="showcase">
      <div className="wrap showcase-grid">
        <div className="sc-col">
          <div className="sc-top reveal">
            <span className="eyebrow">Signature piece</span>
            <h2 className="sc-title">THE<br />MAKER</h2>
            <p className="sc-sub mono">1 / 1 &middot; REAL&#8209;TIME 3D FIGURE</p>
          </div>
          <div className="sc-bottom reveal d2">
            <h4 className="sc-h">MATERIALS</h4>
            <p className="sc-meta">PBR scan &middot; hand retopo &middot; baked lighting &middot; live WebGL render.</p>
          </div>
        </div>

        <div className="sc-stage">
          <div className="sc-card" id="showcase-card">
            <span className="sc-tag mono">8B &middot; FIG&#8209;01</span>
            <span className="sc-corner tl"></span><span className="sc-corner tr"></span>
            <span className="sc-corner bl"></span><span className="sc-corner br"></span>
          </div>
        </div>

        <div className="sc-col right">
          <div className="sc-top reveal d1">
            <h4 className="sc-h">ABOUT THE BUILD</h4>
            <p className="sc-para">Our studio totem &mdash; a one&#8209;of&#8209;one figure of the maker, scanned, retopologised and rendered live in your browser. Every client pipeline gets tested on it first.</p>
          </div>
          <div className="sc-bottom reveal d3">
            <span className="sc-hint mono">DRAG &middot; SCROLL TO ROTATE</span>
            <button className="btn sc-btn" type="button" onClick={() => window.__8bSpin && window.__8bSpin()}>Orbit the figure <span className="arr">&#8635;</span></button>
          </div>
        </div>
      </div>
    </section>
  );
}

const CLIENTS = ['NOVAWORKS', 'HELiX', 'ATLAS+', 'KORU', 'VANTA', 'MERIDIAN', 'OBLIQUE'];
function Clients() {
  return (
    <div className="clients reveal">
      <div className="wrap clients-row">
        <span className="eyebrow" style={{ width: '100%', marginBottom: 6 }}>Trusted by teams shipping the future</span>
        {CLIENTS.map((c) => <span className="client" key={c}>{c}</span>)}
      </div>
    </div>
  );
}

const PROJECTS = [
  { t: 'CHROMA ENGINE', cat: 'Realtime 3D / Brand', yr: '26', tag: 'WEBGL', wide: true, ph: 'HERO RENDER — 16:9' },
  { t: 'FORM FACTOR', cat: 'Product Film', yr: '25', tag: 'FILM', ph: 'PRODUCT FILM' },
  { t: 'NEON CIRCUIT', cat: 'Identity / Motion', yr: '25', tag: 'IDENTITY', ph: 'CASE FRAME' },
  { t: 'DRIFT', cat: 'Interactive Installation', yr: '24', tag: 'SPATIAL', ph: 'INSTALL CAPTURE' },
  { t: 'HALO OS', cat: 'UI System / Motion', yr: '24', tag: 'SYSTEM', ph: 'INTERFACE REEL' },
];
function Work() {
  return (
    <section className="block wrap" id="work">
      <div className="section-head">
        <div>
          <span className="eyebrow reveal">Selected work</span>
          <h2 className="reveal d1">SELECTED<br />WORK</h2>
        </div>
        <span className="idx reveal d2">[ 05 PROJECTS &mdash; 2024&ndash;26 ]</span>
      </div>
      <div className="work-grid">
        {PROJECTS.map((p, i) => (
          <article className={'proj reveal ' + (p.wide ? 'wide d' + ((i % 4) + 1) : 'd' + ((i % 4) + 1))} key={p.t}>
            <div className="proj-media">
              <span className="tag">{p.tag}</span>
              <span className="ph">[ {p.ph} ]</span>
              <span className="open">&#8599;</span>
            </div>
            <div className="proj-meta">
              <h3>{p.t}</h3>
              <span className="cat">{p.cat} &middot; &rsquo;{p.yr}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const SERVICES = [
  { n: '01', t: 'Realtime 3D & WebGL', d: 'Interactive product configurators, scroll experiences and shippable WebGL built for the browser.' },
  { n: '02', t: 'Motion & Product Film', d: 'CG product films, launch reels and looping social cuts rendered end-to-end in house.' },
  { n: '03', t: 'Brand Identity Systems', d: 'Kinetic logos, type systems and living guidelines that hold up in motion and at scale.' },
  { n: '04', t: 'Art Direction', d: 'Visual language, look-dev and creative direction from first frame to final delivery.' },
];
function Services() {
  return (
    <section className="block wrap" id="services">
      <div className="section-head">
        <div>
          <span className="eyebrow reveal">What we do</span>
          <h2 className="reveal d1">CAPABILITIES</h2>
        </div>
        <span className="idx reveal d2">[ FULL&ndash;STACK CREATIVE ]</span>
      </div>
      <div className="svc-list">
        {SERVICES.map((s) => (
          <div className="svc reveal" key={s.n}>
            <span className="num">{s.n}</span>
            <span className="title">{s.t}</span>
            <span className="desc">{s.d}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="block" id="studio" style={{ padding: '40px 0' }}>
      <div className="about reveal">
        <div className="wrap">
          <span className="eyebrow">The studio</span>
          <p className="about-state">
            8B&#8209;Studio is a small crew of designers, animators and engineers turning
            <span className="hl"> static ideas </span>
            into things that
            <span className="hl"> move, react and breathe.</span>
          </p>
          <div className="dash"></div>
          <div className="stats">
            {[['8', 'Years in motion'], ['120+', 'Projects shipped'], ['14', 'Awards & features'], ['9', 'Cities, one studio']].map((s) => (
              <div className="stat" key={s[1]}>
                <div className="n">{s[0]}</div>
                <div className="l">{s[1]}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="block wrap contact" id="contact">
      <span className="eyebrow reveal" style={{ justifyContent: 'center' }}>Let&rsquo;s make something move</span>
      <div className="big reveal d1" style={{ marginTop: 24 }}>
        <a href="mailto:hello@8b.studio">HELLO@<br />8B.STUDIO</a>
      </div>
      <p className="sub reveal d2">Available for select projects &mdash; Q3 2026</p>
      <div className="footer">
        <span>&copy; 2026 8B&#8209;Studio. All rights reserved.</span>
        <span>3D &middot; Motion &middot; Interactive</span>
        <span><a href="#top">Back to top &#8599;</a></span>
      </div>
    </section>
  );
}

/* ---------- Tweaks ---------- */
const TWEAK_DEFAULTS = {
  "accent": "#FF5A1F",
  "displayFont": "Chakra Petch",
  "grid": true
};

const FONTS = {
  'Chakra Petch': "'Chakra Petch', sans-serif",
  'Orbitron': "'Orbitron', sans-serif",
  'Michroma': "'Michroma', sans-serif",
};

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  useReveal();

  useEffect(() => {
    document.documentElement.style.setProperty('--accent', t.accent);
    if (window.__set8BAccent) window.__set8BAccent(t.accent);
  }, [t.accent]);
  useEffect(() => {
    document.documentElement.style.setProperty('--font-display', FONTS[t.displayFont] || FONTS['Chakra Petch']);
  }, [t.displayFont]);
  useEffect(() => {
    const g = document.querySelector('.grid-bg');
    if (g) g.style.display = t.grid ? 'block' : 'none';
  }, [t.grid]);

  const headline = ['DESIGN IN', 'THREE', 'DIMENSIONS'];

  return (
    <React.Fragment>
      <Nav />
      <div className="shell">
        <Hero headline={headline} />
        <Showcase />
        <Clients />
        <Work />
        <Services />
        <About />
        <Contact />
      </div>

      <TweaksPanel>
        <TweakSection label="Accent" />
        <TweakColor label="Accent color" value={t.accent}
          options={['#FF5A1F', '#2A6FDB', '#1F8A5B', '#7A5AE0']}
          onChange={(v) => setTweak('accent', v)} />
        <TweakSection label="Type" />
        <TweakSelect label="Display font" value={t.displayFont}
          options={['Chakra Petch', 'Orbitron', 'Michroma']}
          onChange={(v) => setTweak('displayFont', v)} />
        <TweakSection label="Background" />
        <TweakToggle label="Engineering grid" value={t.grid}
          onChange={(v) => setTweak('grid', v)} />
      </TweaksPanel>
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
