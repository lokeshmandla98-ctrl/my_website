import React, { useState, useEffect } from 'react';
import './Admin.css';

export default function Admin() {
  const DEFAULT_PASS = 'rarecocoa2025';
  const DEFAULT_PIN = '1234';

  const [step, setStep] = useState('password');
  const [passInput, setPassInput] = useState('');
  const [pinInput, setPinInput] = useState('');
  const [loginErr, setLoginErr] = useState(false);
  const [pinErr, setPinErr] = useState(false);
  const [activeTab, setActiveTab] = useState('story');
  const [toastMsg, setToastMsg] = useState('');

  const [data, setData] = useState({
    story: { p1: '', p2: '', img: '' },
    stats: [
      { num: '5', label: 'Years of Mastery' },
      { num: '40+', label: 'Flavours Crafted' },
      { num: '10k+', label: 'Happy Customers' }
    ],
    collections: [],
    slides: [],
    gallery: [
      'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=800&q=80',
      'https://images.unsplash.com/photo-1548907040-4baa42d10919?w=800&q=80',
      'https://images.unsplash.com/photo-1511381939415-e440c0823011?w=800&q=80',
      'https://images.unsplash.com/photo-1542841791-afe962d3bc94?w=800&q=80',
      'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800&q=80',
      'https://images.unsplash.com/photo-1614088685112-0a760b71a3c8?w=800&q=80'
    ],
    journey: [
      { title: 'Sourcing', desc: 'We source the finest cocoa beans directly from sustainable farms.' },
      { title: 'Roasting', desc: 'Slow-roasted in small batches for deep, complex flavours.' },
      { title: 'Refining', desc: 'Ground and refined for hours to achieve silky-smooth texture.' },
      { title: 'Crafting', desc: 'Hand-tempered and moulded for a perfect snap and glossy finish.' }
    ],
    contact: { location: 'Vijayawada, Poranki', phone: '+91 8121725892', ig: '@rarecocoa', hours: 'Mon - Sat, 9AM - 7PM' },
    titles: {
      brand: '', hero_badge: '', hero: '', story_label: '', story: '',
      collections_label: '', collections: '', slideshow_label: '', slideshow: '',
      journey_label: '', journey: '', gallery_label: '', gallery: '',
      cta_label: '', cta: '', contact_label: '', contact: '', qr_label: '', qr: ''
    }
  });

  const [editingColIndex, setEditingColIndex] = useState(-1);
  const [colEditForm, setColEditForm] = useState({
    tab: '', name: '', img: '', subtitle: '', price: '', weight: '', badge: '', flavors: '', note: '', features: '', tagline: '', promises: ''
  });

  const [editingSlideIndex, setEditingSlideIndex] = useState(-1);
  const [slideEditForm, setSlideEditForm] = useState({
    img: '', title: '', desc: '', tag: ''
  });

  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [newPin, setNewPin] = useState('');

  useEffect(() => {
    if (sessionStorage.getItem('rcLogged') === '1') {
      setStep('dashboard');
      loadData();
    }
  }, []);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const doLogin = () => {
    if (passInput.length > 0) {
      setStep('pin');
      setLoginErr(false);
    } else {
      setLoginErr(true);
    }
  };

  const doPinVerify = async () => {
    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passInput, pin: pinInput })
      });
      if (response.ok) {
        const d = await response.json();
        sessionStorage.setItem('rcLogged', '1');
        sessionStorage.setItem('rcToken', d.token);
        setStep('dashboard');
        setPinErr(false);
        loadData();
      } else {
        setPinErr(true);
      }
    } catch (err) {
      setPinErr(true);
      console.error(err);
    }
  };

  const logout = () => {
    sessionStorage.removeItem('rcLogged');
    sessionStorage.removeItem('rcToken');
    setStep('password');
    setPassInput('');
    setPinInput('');
  };

  const loadData = async () => {
    try {
      const response = await fetch('/api/data');
      if (response.ok) {
        const d = await response.json();
        setData(prev => ({
          story: d.story || prev.story,
          stats: (d.stats && d.stats.length) ? d.stats : prev.stats,
          collections: (d.collections && d.collections.length) ? d.collections : prev.collections,
          slides: (d.slides && d.slides.length) ? d.slides : prev.slides,
          gallery: (d.gallery && d.gallery.length) ? d.gallery : prev.gallery,
          journey: (d.journey && d.journey.length) ? d.journey : prev.journey,
          contact: d.contact || prev.contact,
          titles: d.titles || prev.titles
        }));
      }
    } catch (err) {
      console.error('Failed to load data:', err);
    }
  };

  const saveAll = async () => {
    try {
      const token = sessionStorage.getItem('rcToken');
      const response = await fetch('/api/data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(data),
      });
      if (response.ok) {
        showToast('All changes saved! Refresh your website to see updates.');
      } else {
        alert('Failed to save data to server. Invalid token?');
      }
    } catch (err) {
      console.error(err);
      alert('Error saving data to server.');
    }
  };

  const handleDataChange = (section, key, value, index = null) => {
    setData(prev => {
      const newData = { ...prev };
      if (index !== null) {
        newData[section][index] = { ...newData[section][index], [key]: value };
      } else {
        newData[section] = { ...newData[section], [key]: value };
      }
      return newData;
    });
  };

  const changePassword = () => {
    if (!newPass || newPass.length < 4) { alert('Password must be at least 4 characters'); return; }
    if (newPass !== confirmPass) { alert('Passwords do not match'); return; }
    localStorage.setItem('rcAdminPass', newPass);
    showToast('Password updated!');
    setNewPass('');
    setConfirmPass('');
  };

  const changePinSetting = () => {
    if (!newPin || newPin.length !== 4 || isNaN(newPin)) { alert('PIN must be exactly 4 digits'); return; }
    localStorage.setItem('rcAdminPin', newPin);
    showToast('Security PIN updated!');
    setNewPin('');
  };

  // Collections methods
  const openColEdit = (i) => {
    setEditingColIndex(i);
    setColEditForm(data.collections[i]);
  };

  const saveColEdit = () => {
    if (!colEditForm.tab || !colEditForm.name) { alert('Tab name and Collection name are required.'); return; }
    const updatedCols = [...data.collections];
    updatedCols[editingColIndex] = colEditForm;
    setData(prev => ({ ...prev, collections: updatedCols }));
    setEditingColIndex(-1);
  };

  const cancelColEdit = () => setEditingColIndex(-1);

  const addCollection = () => {
    const newCol = { tab: 'New Tab', name: 'New Collection', img: '', subtitle: '', price: '', weight: '', badge: '', flavors: 'Flavor 1\nFlavor 2', note: '', features: '', tagline: '', promises: '' };
    setData(prev => ({ ...prev, collections: [...prev.collections, newCol] }));
    setEditingColIndex(data.collections.length);
    setColEditForm(newCol);
  };

  const deleteCol = (i) => {
    if (!window.confirm('Delete this collection?')) return;
    if (editingColIndex === i) cancelColEdit();
    else if (editingColIndex > i) setEditingColIndex(prev => prev - 1);
    const updatedCols = data.collections.filter((_, idx) => idx !== i);
    setData(prev => ({ ...prev, collections: updatedCols }));
  };

  // Slideshow methods
  const openSlideEdit = (i) => {
    setEditingSlideIndex(i);
    setSlideEditForm(data.slides[i]);
  };

  const saveSlideEdit = () => {
    if (!slideEditForm.img || !slideEditForm.title) { alert('Image URL and Title are required.'); return; }
    const updatedSlides = [...data.slides];
    updatedSlides[editingSlideIndex] = slideEditForm;
    setData(prev => ({ ...prev, slides: updatedSlides }));
    setEditingSlideIndex(-1);
  };

  const cancelSlideEdit = () => setEditingSlideIndex(-1);

  const addSlide = () => {
    const newSlide = { img: 'https://i.ibb.co/k2XjSHfN/1.jpg', title: 'New Product', desc: 'Enter description', tag: 'Enter price' };
    setData(prev => ({ ...prev, slides: [...prev.slides, newSlide] }));
    setEditingSlideIndex(data.slides.length);
    setSlideEditForm(newSlide);
  };

  const deleteSlide = (i) => {
    if (!window.confirm('Delete this slide?')) return;
    if (editingSlideIndex === i) cancelSlideEdit();
    else if (editingSlideIndex > i) setEditingSlideIndex(prev => prev - 1);
    const updatedSlides = data.slides.filter((_, idx) => idx !== i);
    setData(prev => ({ ...prev, slides: updatedSlides }));
  };

  // Gallery methods
  const addGalleryImg = () => {
    const url = window.prompt('Image URL:', 'https://i.ibb.co/');
    if (url && url.trim()) {
      setData(prev => ({ ...prev, gallery: [...prev.gallery, url.trim()] }));
    }
  };

  const editGalleryImg = (i) => {
    const url = window.prompt('Image URL:', data.gallery[i]);
    if (url && url.trim()) {
      const updatedGallery = [...data.gallery];
      updatedGallery[i] = url.trim();
      setData(prev => ({ ...prev, gallery: updatedGallery }));
    }
  };

  const deleteGalleryImg = (i) => {
    if (!window.confirm('Delete this image?')) return;
    const updatedGallery = data.gallery.filter((_, idx) => idx !== i);
    setData(prev => ({ ...prev, gallery: updatedGallery }));
  };

  const resetAll = async () => {
    if (!window.confirm('Are you sure? This will reset everything.')) return;
    try {
      const token = sessionStorage.getItem('rcToken');
      await fetch('/api/data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({})
      });
      window.location.reload();
    } catch (err) {
      console.error(err);
    }
  };

  if (step === 'password') {
    return (
      <div className="login-wrap">
        <div className="login-box">
          <h1>🍫 Rare Cocoa™</h1>
          <p>Admin Panel - Enter password to continue</p>
          <input type="password" placeholder="Enter admin password" value={passInput} onChange={e => setPassInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && doLogin()} />
          <button onClick={doLogin}>Next</button>
          {loginErr && <div className="login-error" style={{ display: 'block' }}>Incorrect password. Try again.</div>}
        </div>
      </div>
    );
  }

  if (step === 'pin') {
    return (
      <div className="login-wrap">
        <div className="login-box">
          <h1>Two-Step Verification</h1>
          <p>Please enter your 4-digit security PIN</p>
          <input type="password" placeholder="Enter PIN" maxLength="4" value={pinInput} onChange={e => setPinInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && doPinVerify()} />
          <button onClick={doPinVerify}>Verify & Login</button>
          {pinErr && <div className="login-error" style={{ display: 'block' }}>Invalid PIN. Access denied.</div>}
          <button className="btn btn-outline" onClick={() => setStep('password')} style={{ marginTop: '1rem', width: 'auto', padding: '0.5rem 1rem' }}>Back to Password</button>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard" style={{ display: 'block' }}>
      <div className="topbar">
        <h2>⚙ Rare Cocoa Admin</h2>
        <div className="topbar-actions">
          <button className="btn btn-success" onClick={saveAll}>✓ Save All</button>
          <a href="/" target="_blank" rel="noreferrer" className="btn btn-outline">👁 View Site</a>
          <button className="btn btn-outline" onClick={logout}>Logout</button>
        </div>
      </div>

      <div className="main">
        <div className="tabs">
          {['story', 'collections', 'slideshow', 'gallery', 'journey', 'contact', 'settings'].map(t => (
            <div key={t} className={`tab ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </div>
          ))}
        </div>

        {activeTab === 'story' && (
          <div className="panel active">
            <div className="card">
              <h3>Our Story</h3>
              <div className="form-group"><label>Story Paragraph 1</label><textarea rows="4" value={data.story.p1} onChange={e => handleDataChange('story', 'p1', e.target.value)}></textarea></div>
              <div className="form-group"><label>Story Paragraph 2</label><textarea rows="4" value={data.story.p2} onChange={e => handleDataChange('story', 'p2', e.target.value)}></textarea></div>
              <div className="form-group"><label>Story Image URL</label><input type="text" value={data.story.img} onChange={e => handleDataChange('story', 'img', e.target.value)} /></div>
              
              <h4 style={{ marginTop: '2rem', marginBottom: '1rem', color: 'var(--gold)' }}>Story Statistics</h4>
              <div className="card-row">
                {data.stats.map((s, i) => (
                  <div key={i} style={{ display: 'contents' }}>
                    <div className="form-group"><label>Stat {i+1} Number</label><input type="text" value={data.stats[i]?.num || ''} onChange={e => handleDataChange('stats', 'num', e.target.value, i)} /></div>
                    <div className="form-group"><label>Stat {i+1} Label</label><input type="text" value={data.stats[i]?.label || ''} onChange={e => handleDataChange('stats', 'label', e.target.value, i)} /></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'collections' && (
          <div className="panel active">
            <div className="card">
              <h3>Menu Collections</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '.85rem', marginBottom: '1rem' }}>Add and manage menu collections (tablets, clusters, spreads, etc).</p>
              <button className="btn btn-gold" onClick={addCollection} style={{ marginBottom: '1rem' }}>+ Add New Collection</button>
              
              <div>
                {data.collections.length === 0 ? (
                  <div style={{ color: 'var(--text-muted)', padding: '1rem', textAlign: 'center' }}>No collections yet. Click "+ Add New Collection" to start.</div>
                ) : (
                  data.collections.map((c, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '.8rem', background: 'var(--bg)', borderRadius: '6px', marginBottom: '.5rem', border: `1px solid ${editingColIndex === i ? 'var(--gold)' : 'var(--border)'}` }}>
                      <img src={c.img || 'https://via.placeholder.com/70?text=No+Img'} alt="" style={{ width: 50, height: 50, objectFit: 'cover', borderRadius: 6, border: '1px solid var(--border)' }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 600, color: 'var(--text)', fontSize: '.9rem' }}>{c.name}</div>
                        <div style={{ color: 'var(--text-muted)', fontSize: '.75rem' }}>Tab: "{c.tab}" | Price: ₹{c.price}</div>
                      </div>
                      <button className="btn btn-outline" onClick={() => openColEdit(i)} style={{ fontSize: '.7rem', padding: '.3rem .8rem' }}>Edit</button>
                      <button className="btn btn-danger" onClick={() => deleteCol(i)} style={{ fontSize: '.7rem', padding: '.3rem .8rem' }}>X</button>
                    </div>
                  ))
                )}
              </div>

              {editingColIndex !== -1 && (
                <div style={{ marginTop: '1rem', padding: '1.5rem', background: 'var(--bg)', border: '1px solid var(--gold)', borderRadius: 8 }}>
                  <h4 style={{ color: 'var(--gold)', marginBottom: '1rem', fontSize: '.95rem' }}>Edit Collection</h4>
                  <div className="card-row">
                    <div className="form-group"><label>Tab Name (short)</label><input type="text" value={colEditForm.tab} onChange={e => setColEditForm({...colEditForm, tab: e.target.value})} /></div>
                    <div className="form-group"><label>Collection Name</label><input type="text" value={colEditForm.name} onChange={e => setColEditForm({...colEditForm, name: e.target.value})} /></div>
                  </div>
                  <div className="form-group"><label>Collection Image URL</label><input type="text" value={colEditForm.img} onChange={e => setColEditForm({...colEditForm, img: e.target.value})} /><div className="hint">This image appears when the collection tab is selected.</div></div>
                  <div className="card-row">
                    <div className="form-group"><label>Subtitle</label><input type="text" value={colEditForm.subtitle} onChange={e => setColEditForm({...colEditForm, subtitle: e.target.value})} /></div>
                    <div className="form-group"><label>Price (number only)</label><input type="text" value={colEditForm.price} onChange={e => setColEditForm({...colEditForm, price: e.target.value})} /></div>
                  </div>
                  <div className="card-row">
                    <div className="form-group"><label>Weight / Size</label><input type="text" value={colEditForm.weight} onChange={e => setColEditForm({...colEditForm, weight: e.target.value})} /></div>
                    <div className="form-group"><label>Badge (optional)</label><input type="text" value={colEditForm.badge} onChange={e => setColEditForm({...colEditForm, badge: e.target.value})} /></div>
                  </div>
                  <div className="form-group"><label>Flavors (one per line)</label><textarea rows="8" value={colEditForm.flavors} onChange={e => setColEditForm({...colEditForm, flavors: e.target.value})}></textarea></div>
                  <div className="form-group"><label>Custom Note (optional)</label><input type="text" value={colEditForm.note} onChange={e => setColEditForm({...colEditForm, note: e.target.value})} /></div>
                  <div className="form-group"><label>Features (one per line, optional)</label><textarea rows="3" value={colEditForm.features} onChange={e => setColEditForm({...colEditForm, features: e.target.value})}></textarea></div>
                  <div className="form-group"><label>Tagline (optional)</label><input type="text" value={colEditForm.tagline} onChange={e => setColEditForm({...colEditForm, tagline: e.target.value})} /></div>
                  <div className="form-group"><label>Promises (one per line)</label><textarea rows="3" placeholder="Zero Chemicals -- icon" value={colEditForm.promises} onChange={e => setColEditForm({...colEditForm, promises: e.target.value})}></textarea></div>
                  <div style={{ display: 'flex', gap: '.5rem' }}>
                    <button className="btn btn-gold" onClick={saveColEdit}>Save Collection</button>
                    <button className="btn btn-outline" onClick={cancelColEdit}>Cancel</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'slideshow' && (
          <div className="panel active">
            <div className="card">
              <h3>Product Slideshow</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '.85rem', marginBottom: '1rem' }}>Add, edit, and reorder slides for the product carousel on your website.</p>
              <button className="btn btn-gold" onClick={addSlide} style={{ marginBottom: '1rem' }}>+ Add New Slide</button>
              
              <div>
                {data.slides.length === 0 ? (
                  <div style={{ color: 'var(--text-muted)', padding: '1rem', textAlign: 'center' }}>No slides yet. Click "+ Add New Slide" to start.</div>
                ) : (
                  data.slides.map((s, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '.8rem', background: 'var(--bg)', borderRadius: '6px', marginBottom: '.5rem', border: `1px solid ${editingSlideIndex === i ? 'var(--gold)' : 'var(--border)'}` }}>
                      <img src={s.img} alt="" style={{ width: 70, height: 70, objectFit: 'cover', borderRadius: 6, border: '1px solid var(--border)' }} onError={(e) => { e.target.src = 'https://via.placeholder.com/70?text=No+Img'; }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 600, color: 'var(--text)', fontSize: '.9rem' }}>{s.title}</div>
                        <div style={{ color: 'var(--text-muted)', fontSize: '.75rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.desc}</div>
                        <div style={{ color: 'var(--gold)', fontSize: '.75rem', marginTop: 2 }}>{s.tag}</div>
                      </div>
                      <button className="btn btn-outline" onClick={() => openSlideEdit(i)} style={{ fontSize: '.7rem', padding: '.3rem .8rem' }}>Edit</button>
                      <button className="btn btn-danger" onClick={() => deleteSlide(i)} style={{ fontSize: '.7rem', padding: '.3rem .8rem' }}>✕</button>
                    </div>
                  ))
                )}
              </div>

              {editingSlideIndex !== -1 && (
                <div style={{ marginTop: '1rem', padding: '1.5rem', background: 'var(--bg)', border: '1px solid var(--gold)', borderRadius: 8 }}>
                  <h4 style={{ color: 'var(--gold)', marginBottom: '1rem', fontSize: '.95rem' }}>Edit Slide</h4>
                  <div className="form-group"><label>Image URL</label><input type="text" value={slideEditForm.img} onChange={e => setSlideEditForm({...slideEditForm, img: e.target.value})} /></div>
                  <div className="form-group"><label>Title</label><input type="text" value={slideEditForm.title} onChange={e => setSlideEditForm({...slideEditForm, title: e.target.value})} /></div>
                  <div className="form-group"><label>Description</label><textarea rows="3" value={slideEditForm.desc} onChange={e => setSlideEditForm({...slideEditForm, desc: e.target.value})}></textarea></div>
                  <div className="form-group"><label>Tag / Price</label><input type="text" value={slideEditForm.tag} onChange={e => setSlideEditForm({...slideEditForm, tag: e.target.value})} /></div>
                  <div style={{ display: 'flex', gap: '.5rem' }}>
                    <button className="btn btn-gold" onClick={saveSlideEdit}>Save Slide</button>
                    <button className="btn btn-outline" onClick={cancelSlideEdit}>Cancel</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'gallery' && (
          <div className="panel active">
            <div className="card">
              <h3>Gallery Images</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '.85rem', marginBottom: '1rem' }}>Manage the gallery images shown on your website.</p>
              <button className="btn btn-gold" onClick={addGalleryImg} style={{ marginBottom: '1rem' }}>+ Add Image</button>
              <div>
                {data.gallery.length === 0 ? (
                  <div style={{ color: 'var(--text-muted)', padding: '1rem', textAlign: 'center' }}>No images yet. Click "+ Add Image" to start.</div>
                ) : (
                  data.gallery.map((url, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '.8rem', background: 'var(--bg)', borderRadius: '6px', marginBottom: '.5rem', border: '1px solid var(--border)' }}>
                      <img src={url} alt="" style={{ width: 70, height: 70, objectFit: 'cover', borderRadius: 6, border: '1px solid var(--border)' }} onError={(e) => { e.target.src = 'https://via.placeholder.com/70?text=No+Img'; }} />
                      <div style={{ flex: 1, minWidth: 0, color: 'var(--text-muted)', fontSize: '.8rem', wordBreak: 'break-all' }}>{url}</div>
                      <button className="btn btn-outline" onClick={() => editGalleryImg(i)} style={{ fontSize: '.7rem', padding: '.3rem .8rem' }}>Edit</button>
                      <button className="btn btn-danger" onClick={() => deleteGalleryImg(i)} style={{ fontSize: '.7rem', padding: '.3rem .8rem' }}>✕</button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'journey' && (
          <div className="panel active">
            {[0, 1, 2, 3].map(i => (
              <div className="card" key={i}>
                <h3>Step {i + 1}</h3>
                <div className="form-group"><label>Title</label><input type="text" value={data.journey[i]?.title || ''} onChange={e => handleDataChange('journey', 'title', e.target.value, i)} /></div>
                <div className="form-group"><label>Description</label><textarea value={data.journey[i]?.desc || ''} onChange={e => handleDataChange('journey', 'desc', e.target.value, i)}></textarea></div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="panel active">
            <div className="card">
              <h3>Contact Information</h3>
              <div className="card-row">
                <div className="form-group"><label>Location</label><input type="text" value={data.contact.location} onChange={e => handleDataChange('contact', 'location', e.target.value)} /></div>
                <div className="form-group"><label>Phone</label><input type="text" value={data.contact.phone} onChange={e => handleDataChange('contact', 'phone', e.target.value)} /></div>
                <div className="form-group"><label>Instagram</label><input type="text" value={data.contact.ig} onChange={e => handleDataChange('contact', 'ig', e.target.value)} /></div>
                <div className="form-group"><label>Hours</label><input type="text" value={data.contact.hours} onChange={e => handleDataChange('contact', 'hours', e.target.value)} /></div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="panel active">
            <div className="card">
              <h3>Change Admin Password</h3>
              <div className="form-group"><label>New Password</label><input type="password" placeholder="Enter new password" value={newPass} onChange={e => setNewPass(e.target.value)} /></div>
              <div className="form-group"><label>Confirm Password</label><input type="password" placeholder="Confirm new password" value={confirmPass} onChange={e => setConfirmPass(e.target.value)} /></div>
              <button className="btn btn-gold" onClick={changePassword}>Update Password</button>
            </div>
            <div className="card">
              <h3>Change Security PIN (2FA)</h3>
              <div className="form-group"><label>New 4-Digit PIN</label><input type="password" maxLength="4" placeholder="Enter 4-digit PIN" value={newPin} onChange={e => setNewPin(e.target.value)} /></div>
              <button className="btn btn-gold" onClick={changePinSetting}>Update PIN</button>
            </div>
            <div className="card">
              <h3>Site Texts & Titles</h3>
              {Object.keys(data.titles).map((key) => {
                // Grouping helpers
                const groups = {
                  brand: "Global",
                  hero_badge: "Hero Section",
                  hero: "Hero Section",
                  story_label: "Story Section",
                  story: "Story Section",
                  collections_label: "Menu / Collections Section",
                  collections: "Menu / Collections Section",
                  slideshow_label: "Products / Slideshow Section",
                  slideshow: "Products / Slideshow Section",
                  journey_label: "Journey Section",
                  journey: "Journey Section",
                  gallery_label: "Gallery Section",
                  gallery: "Gallery Section",
                  cta_label: "CTA Section",
                  cta: "CTA Section",
                  contact_label: "Contact Section",
                  contact: "Contact Section",
                  qr_label: "QR Section",
                  qr: "QR Section"
                };

                const isFirstInGroup = Object.keys(groups).findIndex(k => groups[k] === groups[key]) === Object.keys(groups).indexOf(key);

                return (
                  <div key={key}>
                    {isFirstInGroup && <h4 style={{ color: 'var(--gold)', marginTop: '1rem', marginBottom: '0.5rem', fontSize: '0.9rem' }}>{groups[key]}</h4>}
                    <div className="form-group">
                      <label>{key.replace('_', ' ').toUpperCase()}</label>
                      <input type="text" value={data.titles[key]} onChange={e => handleDataChange('titles', key, e.target.value)} />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="card">
              <h3>Reset All Content</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '.85rem', marginBottom: '1rem' }}>This will reset all content back to defaults.</p>
              <button className="btn btn-danger" onClick={resetAll}>Reset to Defaults</button>
            </div>
          </div>
        )}
      </div>

      {toastMsg && <div className="toast" style={{ display: 'block' }}>{toastMsg}</div>}
    </div>
  );
}