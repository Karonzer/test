import Image from 'next/image';

export default function Home() {
  return (
    <main className="page">
      <header className="header">
        <div className="logo">
          <span className="logo-dot" />
          <span>PIXEL FORGE</span>
        </div>
        <nav className="nav">
          <a href="#highlights">Games</a>
          <a href="#box">Gear</a>
          <a href="#faq">Support</a>
        </nav>
        <a className="btn" href="#pricing">Sign In</a>
      </header>

      <section className="hero">
        <div>
          <div className="badge">NEW DROP • RETRO EDITION</div>
          <h1>Play like it’s 1999 — but faster.</h1>
          <p>
            Pixel Forge bundles classic titles, CRT-grade visuals, and modern
            latency fixes for gamers who want the real feel.
          </p>
          <div className="cta-row">
            <a className="btn" href="#pricing">Buy Now</a>
            <a className="btn secondary" href="#trailer">Watch Trailer</a>
          </div>
        </div>
        <div className="hero-image">
          <Image
            src="/hero-retro.svg"
            alt="Retro gaming desk setup"
            width={520}
            height={360}
            priority
          />
        </div>
      </section>

      <section id="highlights">
        <div className="section-title">PRODUCT HIGHLIGHTS</div>
        <div className="card-row">
          <div className="card red">
            <h3>Zero-Delay Input</h3>
            <p className="mono">Low-latency drivers tuned for arcade-grade response.</p>
          </div>
          <div className="card blue">
            <h3>CRT Shader Pack</h3>
            <p className="mono">Scanlines, bloom, and phosphor glow without the smear.</p>
          </div>
          <div className="card yellow">
            <h3>Collector’s Box</h3>
            <p className="mono">Steelbook, manual replica, and artbook prints.</p>
          </div>
        </div>
      </section>

      <section id="box">
        <div className="section-title">WHAT’S IN THE BOX</div>
        <div className="list">
          <div className="list-item">
            <div className="marker red">●</div>
            <div>
              <div><strong>Pixel Forge Core</strong></div>
              <div className="mono" style={{ color: '#777777' }}>Base launcher + 40 classic titles</div>
            </div>
            <div className="mono price"><strong>$49</strong></div>
          </div>
          <div className="list-item">
            <div className="marker blue">■</div>
            <div>
              <div><strong>Shader Pack</strong></div>
              <div className="mono" style={{ color: '#777777' }}>CRT, scanline, and vivid phosphor presets</div>
            </div>
            <div className="mono price"><strong>$19</strong></div>
          </div>
          <div className="list-item">
            <div className="marker green">▲</div>
            <div>
              <div><strong>Collector’s Bundle</strong></div>
              <div className="mono" style={{ color: '#777777' }}>Steelbook, artbook, and manual replica</div>
            </div>
            <div className="mono price"><strong>$89</strong></div>
          </div>
        </div>
      </section>

      <section>
        <div className="section-title">PLAYER REVIEWS</div>
        <div className="review-grid">
          <div className="review">
            <p><strong>“It feels like my old arcade cabinet, but on a modern monitor.”</strong></p>
            <p className="mono" style={{ color: '#777777' }}>— Dex, speedrunner</p>
          </div>
          <div className="review">
            <p><strong>“The shader pack nailed the glow. Instant nostalgia.”</strong></p>
            <p className="mono" style={{ color: '#777777' }}>— Miko, collector</p>
          </div>
        </div>
        <div className="stats" style={{ marginTop: 24 }}>
          <div className="stat red">
            <div style={{ fontSize: 32, fontWeight: 700 }}>4.9/5</div>
            <div className="mono">Average rating</div>
          </div>
          <div className="stat blue">
            <div style={{ fontSize: 32, fontWeight: 700 }}>120K</div>
            <div className="mono">Players equipped</div>
          </div>
          <div className="stat yellow">
            <div style={{ fontSize: 32, fontWeight: 700 }}>3-Year</div>
            <div className="mono">Update guarantee</div>
          </div>
        </div>
      </section>

      <section id="pricing">
        <div className="section-title">PRICING</div>
        <div className="pricing">
          <div className="price-card">
            <h3>Standard</h3>
            <div style={{ fontSize: 36, fontWeight: 700 }}>$49</div>
            <p className="mono" style={{ color: '#777777' }}>Core pack + shader starter</p>
            <a className="btn" href="#">Add to Cart</a>
          </div>
          <div className="price-card featured">
            <h3>Collector’s</h3>
            <div style={{ fontSize: 36, fontWeight: 700 }}>$89</div>
            <p className="mono">Everything + artbook + steelbook</p>
            <a className="btn" href="#">Buy Collector’s</a>
          </div>
        </div>
      </section>

      <section id="faq">
        <div className="section-title">FAQ</div>
        <div className="faq">
          <div className="faq-item">
            <div><strong>Does it work on modern PCs?</strong></div>
            <div className="mono" style={{ color: '#777777' }}>Yes — Windows, macOS, and Steam Deck supported.</div>
          </div>
          <div className="faq-item">
            <div><strong>Do I need a controller?</strong></div>
            <div className="mono" style={{ color: '#777777' }}>No, keyboard works. But arcade sticks feel perfect.</div>
          </div>
          <div className="faq-item">
            <div><strong>Is there a refund?</strong></div>
            <div className="mono" style={{ color: '#777777' }}>14-day refund if you’ve played under 2 hours.</div>
          </div>
        </div>
      </section>

      <section className="final-cta">
        <h2>Ready to press start?</h2>
        <p className="mono">Download instantly and get the retro pack today.</p>
        <div className="cta-row">
          <a className="btn secondary" href="#pricing">Buy Now</a>
        </div>
      </section>

      <footer className="footer">
        <div style={{ fontWeight: 700, color: '#000000' }}>PIXEL FORGE</div>
        <div>Product • Support • Careers • Terms</div>
        <div>© 2026 Pixel Forge. All rights reserved.</div>
      </footer>
    </main>
  );
}
