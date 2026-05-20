import { useState, useEffect, useRef } from 'react';
import './Home.css';

export default function Home() {
  const [data, setData] = useState({
    titles: {},
    story: {},
    stats: [],
    collections: [],
    slides: [],
    gallery: [],
    journey: [],
    contact: {}
  });

  const [activeCol, setActiveCol] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const slideIntervalRef = useRef(null);

  useEffect(() => {
    fetch('/api/data')
      .then(res => res.json())
      .then(d => {
        setData(prev => ({ ...prev, ...d }));
      })
      .catch(err => console.error('Failed to load data:', err));
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const hb = document.getElementById('heroBg');
      if (hb && window.scrollY < window.innerHeight) {
        hb.style.transform = `scale(1.1) translateY(${window.scrollY * 0.15}px)`;
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    
    return () => obs.disconnect();
  }, [data]);

  // Tilt effect
  useEffect(() => {
    const elements = document.querySelectorAll('.tilt-3d');
    const handleMouseMove = (e) => {
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -10;
      const rotateY = ((x - centerX) / centerX) * 10;
      el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    };
    const handleMouseLeave = (e) => {
      e.currentTarget.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    };

    elements.forEach(el => {
      el.addEventListener('mousemove', handleMouseMove);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    return () => {
      elements.forEach(el => {
        el.removeEventListener('mousemove', handleMouseMove);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  });

  // Particles
  useEffect(() => {
    const pc = document.getElementById('particles');
    if (!pc) return;
    pc.innerHTML = '';
    for (let i = 0; i < 10; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      const s = Math.random() * 3 + 1;
      p.style.width = s + 'px';
      p.style.height = s + 'px';
      p.style.left = Math.random() * 100 + '%';
      p.style.animationDuration = (Math.random() * 20 + 15) + 's';
      p.style.animationDelay = (-Math.random() * 25) + 's';
      pc.appendChild(p);
    }
  }, []);

  // Slideshow
  useEffect(() => {
    startAutoPlay();
    return () => stopAutoPlay();
  }, [currentSlide, data.slides]);

  const startAutoPlay = () => {
    stopAutoPlay();
    if (data.slides && data.slides.length > 0) {
      slideIntervalRef.current = setInterval(() => {
        setCurrentSlide(prev => (prev + 1) >= data.slides.length ? 0 : prev + 1);
      }, 4000);
    }
  };

  const stopAutoPlay = () => {
    if (slideIntervalRef.current) clearInterval(slideIntervalRef.current);
  };

  const goToSlide = (n) => {
    let target = n;
    if (target < 0) target = data.slides.length - 1;
    if (target >= data.slides.length) target = 0;
    setCurrentSlide(target);
  };

  const defaultGallery = [
    'https://i.ibb.co/k2XjSHfN/1.jpg','https://i.ibb.co/dshQfHsB/1.jpg','https://i.ibb.co/DDCHH4m4/1.jpg',
    'https://i.ibb.co/7t6Fr7B3/1.jpg','https://i.ibb.co/QvYWsSzh/1.jpg','https://i.ibb.co/v6F2RYH4/1.jpg',
    'https://i.ibb.co/nsS5ZXJQ/1.jpg','https://i.ibb.co/bg8bC5R3/1.jpg','https://i.ibb.co/pB9p3Yn5/1.jpg',
    'https://i.ibb.co/HTXQ63W2/1.jpg','https://i.ibb.co/xKQ268bn/1.jpg','https://i.ibb.co/jvRwXYpY/1.jpg',
    'https://i.ibb.co/TqWkQ6HP/1.jpg','https://i.ibb.co/NnsJdkd7/1.jpg','https://i.ibb.co/nqBMjQfZ/1.jpg',
    'https://i.ibb.co/M0XpRtK/1.jpg','https://i.ibb.co/r2dWT9qz/1.jpg','https://i.ibb.co/mCxxLmfy/1.jpg',
    'https://i.ibb.co/qLNHq5NT/1.jpg'
  ];

  const galleryImages = (data.gallery && data.gallery.length) ? data.gallery : defaultGallery;

  const handleGalleryClick = (e) => {
    const el = e.currentTarget;
    const isExpanded = el.classList.contains('expanded');
    document.querySelectorAll('.gallery-item-admin').forEach(item => item.classList.remove('expanded'));
    if (!isExpanded) {
      el.classList.add('expanded');
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <>
      <nav id="navbar" className={scrolled ? 'scrolled' : ''}>
        <a href="#" className="nav-logo">{data.titles?.brand || 'Rare Cocoa™'}</a>
        <ul className={`nav-links ${isNavOpen ? 'open' : ''}`}>
          <li><a href="#about" onClick={() => setIsNavOpen(false)}>About</a></li>
          <li><a href="#collections" onClick={() => setIsNavOpen(false)}>Menu</a></li>
          <li><a href="#products" onClick={() => setIsNavOpen(false)}>Products</a></li>
          <li><a href="#process" onClick={() => setIsNavOpen(false)}>Process</a></li>
          <li><a href="#gallery" onClick={() => setIsNavOpen(false)}>Gallery</a></li>
          <li><a href="#contact" onClick={() => setIsNavOpen(false)}>Contact</a></li>
        </ul>
        <button className="nav-toggle" onClick={() => setIsNavOpen(!isNavOpen)} aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
      </nav>

      <div className="particles" id="particles"></div>

      <section className="hero" id="hero">
        <div className="hero-bg" id="heroBg"></div>
        <div className="hero-overlay"></div>
        <div className="hero-content tilt-3d">
          <span className="hero-badge tilt-3d-inner">{data.titles?.hero_badge || 'Farm to Bar • Vijayawada'}</span>
          <h1 className="tilt-3d-inner" dangerouslySetInnerHTML={{ __html: data.titles?.hero || 'The <em>Soul</em> of Chocolate' }}></h1>
          <p className="hero-sub tilt-3d-inner">Crafted by one hand — Pure, artisanal, farm-to-bar chocolate made with passion.</p>
          <div className="hero-cta tilt-3d-inner">
            <a href="#products" className="btn btn-primary">Explore Products</a>
            <a href="#about" className="btn btn-outline">Our Story</a>
          </div>
        </div>
        <div className="scroll-indicator"><span>Scroll</span><div className="scroll-line"></div></div>
      </section>

      <section id="about">
        <div className="about">
          <div className="about-img reveal tilt-3d">
            <img className="tilt-3d-inner" src={data.story?.img || "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=800&q=80"} alt="Cocoa craftsmanship" />
          </div>
          <div className="reveal tilt-3d">
            <div className="tilt-3d-inner">
              <span className="section-label">{data.titles?.story_label || 'Our Story'}</span>
              <h2 className="section-title">{data.titles?.story || 'Crafted by One Hand, Loved by Thousands'}</h2>
              <div className="divider"></div>
              <p className="section-desc">{data.story?.p1 || 'Rare Cocoa is a freshly crafted, small-scale chocolate unit based in Vijayawada, Poranki. From carefully selected cocoa beans to the finished bar, every step is handled with artisanal care and deep passion.'}</p>
              <br />
              <p className="section-desc">{data.story?.p2 || 'Our pure cocoa butter and farm-to-bar chocolate reflect the true soul of cocoa — uncompromised quality and rich flavours.'}</p>
              
              <div className="stat-row">
                {data.stats && data.stats.length > 0 ? data.stats.map((stat, i) => (
                  <div className="stat" key={i}>
                    <div className="stat-num">{stat.num}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                )) : (
                  <>
                    <div className="stat"><div className="stat-num">340+</div><div className="stat-label">Creations</div></div>
                    <div className="stat"><div className="stat-num">47.3K</div><div className="stat-label">Community</div></div>
                    <div className="stat"><div className="stat-num">100%</div><div className="stat-label">Pure Cocoa</div></div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features-section" id="collections">
        <div style={{textAlign: 'center'}} className="reveal">
          <span className="section-label">{data.titles?.collections_label || 'Our Menu'}</span>
          <h2 className="section-title">{data.titles?.collections || 'Craft Chocolate Menu'}</h2>
          <div className="divider" style={{margin: '1rem auto'}}></div>
          <p className="section-desc" style={{margin: '0 auto', textAlign: 'center'}}>Handcrafted with care. Choose your collection, pick your flavour.</p>
        </div>
        
        {data.collections && data.collections.length > 0 && (
          <>
            <div className="col-tabs reveal">
              {data.collections.map((c, i) => (
                <button key={i} className={`col-tab ${activeCol === i ? 'active' : ''}`} onClick={() => setActiveCol(i)}>
                  {c.tab}
                </button>
              ))}
            </div>
            <div>
              {data.collections.map((c, i) => {
                const flavors = (c.flavors || '').split('\n').filter(l => l.trim()).map((f, j) => {
                  const parts = f.trim().split(' — ');
                  let name = parts[0];
                  const price = parts[1] || '';
                  const isNew = name.indexOf('[NEW]') > -1;
                  name = name.replace('[NEW]', '').trim();
                  return (
                    <div className="flavor-item" key={j}>
                      <span className="flavor-num">{j + 1}</span>
                      <span className="flavor-name">{name}{isNew && <span className="flavor-new" style={{marginLeft: 5}}>New</span>}</span>
                      {price && <span className="flavor-price">₹{price}</span>}
                    </div>
                  );
                });

                const features = (c.features || '').split('\n').filter(l => l.trim()).map((f, j) => (
                  <span key={j}>{f.trim()}</span>
                ));

                const promises = (c.promises || '').split('\n').filter(l => l.trim()).map((p, j) => {
                  const parts = p.trim().split(' — ');
                  return (
                    <div className="promise" key={j}>
                      <span className="promise-icon">{parts[1] || '✓'}</span>
                      <div className="promise-text" dangerouslySetInnerHTML={{ __html: (parts[0] || p.trim()).replace(' ', '<br>') }}></div>
                    </div>
                  );
                });

                return (
                  <div key={i} className={`col-card tilt-3d ${activeCol === i ? 'active' : ''}`}>
                    <div className="tilt-3d-inner col-card-grid">
                      <div className="col-img-side">
                        <img src={c.img || 'https://images.unsplash.com/photo-1548907040-4baa42d10919?w=800&q=80'} alt={c.name} />
                      </div>
                      <div className="col-content-side">
                        <div className="col-header">
                          <div className="col-name">{c.name}</div>
                          {c.badge && <div className="col-badge">{c.badge}</div>}
                          <div className="col-price"><span>₹</span>{c.price}</div>
                          <div className="col-detail">{c.weight}</div>
                        </div>
                        {c.subtitle && <div className="col-subtitle">{c.subtitle}</div>}
                        <div className="flavor-grid">{flavors}</div>
                        {features.length > 0 && <div className="col-features" style={{marginTop: '1rem'}}>{features}</div>}
                        {promises.length > 0 && <div className="promise-row">{promises}</div>}
                        {c.note && <div style={{marginTop: '1.5rem', textAlign: 'center', color: 'var(--gold)', fontFamily: '"Playfair Display", serif', fontStyle: 'italic'}}>{c.note}</div>}
                        {c.tagline && <div style={{textAlign: 'center', marginTop: '1rem'}}><span className="col-tagline">{c.tagline}</span></div>}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </section>

      <section id="products" className="slideshow-section">
        <div style={{textAlign: 'center'}} className="reveal">
          <span className="section-label">{data.titles?.slideshow_label || 'Our Products'}</span>
          <h2 className="section-title">{data.titles?.slideshow || 'Premium Catalogue'}</h2>
          <div className="divider" style={{margin: '1rem auto'}}></div>
          <p className="section-desc" style={{margin: '0 auto', textAlign: 'center'}}>Every product is made with fine cocoa beans, pure cocoa butter, and zero preservatives.</p>
        </div>
        
        {data.slides && data.slides.length > 0 && (
          <div className="slideshow-wrapper reveal tilt-3d">
            <div className="slideshow-container depth-shadow tilt-3d-inner" onMouseEnter={stopAutoPlay} onMouseLeave={startAutoPlay} onTouchStart={stopAutoPlay}>
              <div className="slideshow-track" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                {data.slides.map((s, i) => (
                  <div className="slide" key={i}>
                    <img src={s.img} alt={s.title} />
                    <div className="slide-overlay">
                      <div className="slide-title">{s.title}</div>
                      <div className="slide-desc">{s.desc}</div>
                      <span className="slide-tag">{s.tag}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button className="slidenav slidenav-prev" onClick={() => goToSlide(currentSlide - 1)} aria-label="Previous">&#8249;</button>
              <button className="slidenav slidenav-next" onClick={() => goToSlide(currentSlide + 1)} aria-label="Next">&#8250;</button>
            </div>
            <div className="slidedots">
              {data.slides.map((_, i) => (
                <button key={i} className={`slidedot ${i === currentSlide ? 'active' : ''}`} onClick={() => goToSlide(i)} aria-label={`Go to slide ${i + 1}`}></button>
              ))}
            </div>
          </div>
        )}
      </section>

      <section id="process">
        <div style={{textAlign: 'center'}} className="reveal">
          <span className="section-label">{data.titles?.journey_label || 'The Journey'}</span>
          <h2 className="section-title">{data.titles?.journey || 'From Bean to Bar'}</h2>
          <div className="divider" style={{margin: '1rem auto'}}></div>
        </div>
        <div className="process-steps">
          {data.journey && data.journey.length > 0 ? data.journey.map((step, i) => (
             <div className="step reveal tilt-3d" key={i}>
               <div className="tilt-3d-inner">
                 <div className="step-icon">
                    {/* Simplified icon for all, or you could map specific SVG strings if they were saved */}
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/></svg>
                 </div>
                 <span className="step-num">PHASE 0{i+1}</span>
                 <h3>{step.title}</h3>
                 <p>{step.desc}</p>
               </div>
             </div>
          )) : (
            <>
              <div className="step reveal tilt-3d"><div className="tilt-3d-inner"><div className="step-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8h-2c0-2.9-1-5-2-7-1.47 1.25-3.26 1.91-5 2a7 7 0 0 0-1 14z"/><path d="M7 16H5l-1 5h5l-1-5z"/></svg></div><span className="step-num">PHASE 01</span><h3>Sourcing</h3><p>Premium cocoa beans carefully selected from trusted ethical farms.</p></div></div>
              <div className="step reveal tilt-3d"><div className="tilt-3d-inner"><div className="step-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.5 5 6.5 2 1.5 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.292 1-3a2.5 2.5 0 0 0 2.5 3.5z"/></svg></div><span className="step-num">PHASE 02</span><h3>Roasting</h3><p>Slow-roasted in small batches to unlock deep, complex aromatic profiles.</p></div></div>
              <div className="step reveal tilt-3d"><div className="tilt-3d-inner"><div className="step-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/></svg></div><span className="step-num">PHASE 03</span><h3>Refining</h3><p>Stone-ground for 48 hours to achieve an incomparable silky-smooth texture.</p></div></div>
              <div className="step reveal tilt-3d"><div className="tilt-3d-inner"><div className="step-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/><path d="M19 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/><path d="M5 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/><path d="M12 17c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/><path d="M7 8l10 8"/><path d="M7 16l10-8"/></svg></div><span className="step-num">PHASE 04</span><h3>Crafting</h3><p>Hand-tempered and poured into moulds for that signature perfect snap.</p></div></div>
            </>
          )}
        </div>
      </section>

      <section className="features-section" id="gallery">
        <div style={{textAlign: 'center'}} className="reveal">
          <span className="section-label">{data.titles?.gallery_label || 'Our Craft'}</span>
          <h2 className="section-title">{data.titles?.gallery || 'Gallery'}</h2>
          <div className="divider" style={{margin: '1rem auto'}}></div>
        </div>
        <div className="gallery-grid-admin">
          {galleryImages.map((img, i) => (
            <div key={i} className="gallery-item-admin tilt-3d reveal" onClick={handleGalleryClick}>
              <img src={img} alt="Gallery" className="tilt-3d-inner" />
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="cta-banner reveal tilt-3d">
          <div className="tilt-3d-inner">
            <span className="section-label">{data.titles?.cta_label || 'Get in Touch'}</span>
            <h2 className="section-title">{data.titles?.cta || 'Taste the Difference'}</h2>
            <p className="section-desc">Ready for pure, handcrafted chocolate? Reach out for orders or collaborations.</p>
            <a href="#contact" className="btn btn-primary">Contact Us</a>
          </div>
        </div>
      </section>

      <section id="contact">
        <div style={{textAlign: 'center'}} className="reveal">
          <span className="section-label">{data.titles?.contact_label || 'Reach Out'}</span>
          <h2 className="section-title">{data.titles?.contact || 'Contact Us'}</h2>
          <div className="divider" style={{margin: '1rem auto'}}></div>
        </div>
        <div className="contact-grid">
          <div className="contact-info reveal">
            <div className="contact-item"><div className="contact-icon">📍</div><div><h4>Location</h4><p>{data.contact?.location || 'Vijayawada, Poranki'}</p></div></div>
            <div className="contact-item"><div className="contact-icon">📞</div><div><h4>Phone</h4><p>{data.contact?.phone || '+91 8121725892'}</p></div></div>
            <div className="contact-item"><div className="contact-icon">📸</div><div><h4>Instagram</h4><p>{data.contact?.ig || '@rarecocoa'}</p></div></div>
            <div className="contact-item"><div className="contact-icon">🕘</div><div><h4>Hours</h4><p>{data.contact?.hours || 'Mon - Sat, 9AM - 7PM'}</p></div></div>
          </div>
          <form className="contact-form reveal" onSubmit={(e) => { e.preventDefault(); alert('Thank you!'); }}>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" required></textarea>
            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
        </div>
      </section>

      <section className="qr-section">
        <div className="reveal tilt-3d">
          <div className="tilt-3d-inner">
            <span className="section-label">{data.titles?.qr_label || 'Follow the Journey'}</span>
            <h2 className="section-title">{data.titles?.qr || 'Scan to Follow Us'}</h2>
            <p className="section-desc" style={{margin: '0 auto', textAlign: 'center'}}>Join our community of 47.3K chocolate lovers on Instagram.</p>
            <a href="https://instagram.com/rarecocoa" target="_blank" rel="noreferrer" style={{textDecoration: 'none'}}>
              <div className="qr-container">
                <img src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=https://www.instagram.com/rarecocoa/&color=C9A54E&bgcolor=FFFFFF" alt="Scan to follow @rarecocoa on Instagram" />
              </div>
            </a>
            <div className="qr-handle">@rarecocoa</div>
            <a href="https://instagram.com/rarecocoa" target="_blank" rel="noreferrer" className="ig-link" style={{marginTop: '1.5rem'}}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/></svg>
              Follow on Instagram
            </a>
          </div>
        </div>
      </section>

      <footer>
        <a href="#" className="nav-logo">{data.titles?.brand || 'Rare Cocoa™'}</a>
        <p>© 2025 Rare Cocoa. All rights reserved.</p>
      </footer>
    </>
  );
}