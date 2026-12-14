import React, { useState } from 'react';
import {
  ArrowLeft, ArrowRight, Award, BookOpen, Building2, Calendar, Camera,
  Coffee, Compass, Droplets, Globe2, GraduationCap, HeartPulse, Home as HomeIcon,
  Landmark, Leaf, MapPin, Mountain, Route, ShieldCheck, Sparkles, Sprout, Trees, Users
} from 'lucide-react';
import { mandals, villages } from './data.js';

const mandalHighlights = [
  { name: 'Paderu', zone: 'paderu', role: 'District Headquarters & ITDA Hub', villages: ['Modapalli', 'Chintalaveedhi', 'Gonduru'] },
  { name: 'Araku Valley', zone: 'araku', role: 'Coffee Museum, Padmapuram & Tribal Heritage', villages: ['Padmapuram', 'Sunkarametta', 'Madagada'] },
  { name: 'Ananthagiri', zone: 'araku', role: 'Borra Caves, Coffee Estates & Waterfalls', villages: ['Borra', 'Katiki', 'Damuku'] },
  { name: 'Chintapalli', zone: 'paderu', role: 'Lambasingi Mist Highlands & Spice Crops', villages: ['Lambasingi', 'Tajangi', 'Lothugadda'] },
  { name: 'Munchangiputtu', zone: 'araku', role: 'Matsyagundam Sacred Fish Pool & Valley Hamlets', villages: ['Matsyagundam', 'Jolaput', 'Kilagada'] },
  { name: 'Hukumpeta', zone: 'paderu', role: 'Terraced Paddy, Turmeric & Bamboo Crafts', villages: ['Hukumpeta', 'Uppa', 'Sukkuru'] },
  { name: 'Dumbriguda', zone: 'araku', role: 'Chaparai Waterfalls & Tribal Weekly Shandies', villages: ['Chaparai', 'Araku Colony', 'Kinchumanda'] },
  { name: 'Gudem Kotha Veedhi', zone: 'paderu', role: 'Highland Forest Corridor & Pine Plantations', villages: ['G.K. Veedhi', 'Dharakonda', 'Sapparla'] },
  { name: 'Kothapalli', zone: 'paderu', role: 'Kothapalli Waterfalls & Eco-Tourism Belt', villages: ['Kothapalli', 'Vanjangi', 'Gangavaram'] },
  { name: 'Rampachodavaram', zone: 'rampa', role: 'Maredumilli Eco-Forests & Agency Division', villages: ['Maredumilli', 'Jalatarangini', 'Bhupathipalem'] },
  { name: 'Devipatnam', zone: 'rampa', role: 'Godavari Basin, Papi Hills & River Valleys', villages: ['Devipatnam', 'Papi Kondalu', 'Kachuluru'] }
];

export default function AboutDistrictPage({ te, go, onPreviewPhoto }) {
  const [zoneFilter, setZoneFilter] = useState('all');

  const filteredMandals = mandalHighlights.filter(
    (m) => zoneFilter === 'all' || m.zone === zoneFilter
  );

  const portalMandals = mandals.map((m) => m.split(' (')[0]);
  const portalVillages = villages.filter((v) => !v.startsWith('Sample '));

  const tourismCards = [
    {
      src: '/images/alluri-valley.jpg',
      title: te ? 'అరకు లోయ & కాఫీ తోటలు' : 'Araku Valley & Coffee Estates',
      tag: 'Scenic Valley',
      caption: 'Misty mountain terraces, GI-tagged Arabica coffee estates, and Padmapuram Gardens.'
    },
    {
      src: '/images/alluri-hills.jpg',
      title: te ? 'కటికి & చాపరాయి జలపాతాలు' : 'Katiki & Chaparai Waterfalls',
      tag: 'Waterfalls',
      caption: 'Crystal-clear mountain cascades carving through lush Eastern Ghats forests.'
    },
    {
      src: '/images/alluri-hero.jpg',
      title: te ? 'లంబసింగి & అనంతుగిరి ఘాట్' : 'Lambasingi & Ananthagiri Ghats',
      tag: 'Highland Mist',
      caption: 'Cool winter mist, winding Eastern Ghats viewpoints, and silver oak canopies.'
    },
    {
      src: '/images/hero-banner.jpg',
      title: te ? 'పాడేరు & మారేడుమిల్లి పర్యావరణ పర్యాటకం' : 'Paderu & Maredumilli Eco-Tourism',
      tag: 'Eco Trail',
      caption: 'Bamboo groves, sacred forest streams, and serene hill village corridors.'
    }
  ];

  const sectionsNav = [
    { id: 'about-intro', label: te ? 'పరిచయం' : 'Introduction' },
    { id: 'about-profile', label: te ? 'జిల్లా ప్రొఫైల్' : 'District Profile' },
    { id: 'about-history', label: te ? 'చరిత్ర' : 'History' },
    { id: 'about-culture', label: te ? 'సంస్కృతి' : 'Culture & Traditions' },
    { id: 'about-geography', label: te ? 'భూగోళం & ప్రకృతి' : 'Geography & Nature' },
    { id: 'about-mandals', label: te ? 'మండలాలు & గ్రామాలు' : 'Mandals & Villages' },
    { id: 'about-tourism', label: te ? 'పర్యాటకం & అభివృద్ధి' : 'Tourism & Development' }
  ];

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="about-page-root">
      {/* Full-Width Hero Section */}
      <section className="about-hero-banner">
        <div className="about-hero-bg" />
        <div className="about-hero-overlay" />
        <div className="about-container about-hero-inner">
          <div className="about-hero-top">
            <button type="button" className="about-back-btn" onClick={() => go('home')}>
              <ArrowLeft size={16} />
              <span>{te ? 'హోమ్ పేజీకి తిరిగి వెళ్ళండి' : 'Back to Home'}</span>
            </button>
            <span className="about-official-pill">
              <Leaf size={14} />
              <span>{te ? 'ఆంధ్రప్రదేశ్ · అధికారిక జిల్లా సమాచారం' : 'ANDHRA PRADESH · DISTRICT PROFILE'}</span>
            </span>
          </div>

          <div className="about-hero-grid">
            <div className="about-hero-copy">
              <h1>
                {te ? 'అల్లూరి సీతారామరాజు జిల్లా గురించి' : 'About Alluri Sitharama Raju District'}
              </h1>
              <p>
                {te
                  ? 'తూర్పు కనుమల హరిత కొండలు, గొప్ప గిరిజన వారసత్వం, కాఫీ తోటలు మరియు పారదర్శక డిజిటల్ పాలనకు నిలయమైన పాడేరు కేంద్రంగా ఉన్న ప్రత్యేక జిల్లా.'
                  : 'Nestled across the mist-draped Eastern Ghats with Paderu as its headquarters, Alluri Sitharama Raju District blends legendary freedom-fighter heritage, vibrant tribal culture, GI-tagged Araku coffee, and citizen-first digital governance.'}
              </p>
              <div className="about-hero-actions">
                <button type="button" className="about-btn-green" onClick={() => scrollToSection('about-mandals')}>
                  <span>{te ? 'మండలాలు & గ్రామాలు చూడండి' : 'Explore Mandals & Villages'}</span>
                  <ArrowRight size={16} />
                </button>
                <button type="button" className="about-btn-blue" onClick={() => scrollToSection('about-tourism')}>
                  <Camera size={16} />
                  <span>{te ? 'పర్యాటక ప్రదేశాలు' : 'Tourism & Nature'}</span>
                </button>
              </div>
            </div>

            <div className="about-hero-kpis">
              <div className="about-kpi-glass">
                <Building2 size={22} className="ak-green" />
                <strong>Paderu</strong>
                <span>{te ? 'జిల్లా కేంద్రం' : 'District Headquarters'}</span>
              </div>
              <div className="about-kpi-glass">
                <Calendar size={22} className="ak-blue" />
                <strong>04 Apr 2022</strong>
                <span>{te ? 'జిల్లా ఏర్పాటు' : 'District Formed'}</span>
              </div>
              <div className="about-kpi-glass">
                <Compass size={22} className="ak-green" />
                <strong>14,236 Sq.Km</strong>
                <span>{te ? 'విస్తీర్ణం' : 'Eastern Ghats Area'}</span>
              </div>
              <div className="about-kpi-glass">
                <Users size={22} className="ak-blue" />
                <strong>10.35 Lakh+</strong>
                <span>{te ? 'జనాభా' : 'Citizen Population'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* In-Page Section Jump Bar (Not a Sidebar!) */}
      <div className="about-anchor-bar">
        <div className="about-container about-anchor-inner">
          {sectionsNav.map((item) => (
            <button
              key={item.id}
              type="button"
              className="about-anchor-pill"
              onClick={() => scrollToSection(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Full-Width Dashboard Content */}
      <div className="about-container about-sections-stack">
        {/* 1. District Introduction & 2. About Alluri Sitharama Raju District */}
        <section className="about-split-2">
          <article id="about-intro" className="about-card about-card-emerald">
            <div className="about-card-head">
              <span className="about-ico-badge green"><Globe2 size={20} /></span>
              <div>
                <span className="about-eyebrow">01 · {te ? 'జిల్లా పరిచయం' : 'DISTRICT INTRODUCTION'}</span>
                <h2>{te ? 'జిల్లా పరిచయం' : 'District Introduction'}</h2>
              </div>
            </div>
            <p className="about-lead">
              {te
                ? 'అల్లూరి సీతారామరాజు జిల్లా ఆంధ్రప్రదేశ్ రాష్ట్రంలోని అత్యంత సహజ సౌందర్యంతో కూడిన గిరిజన ప్రధాన కొండ ప్రాంత జిల్లా.'
                : 'Alluri Sitharama Raju (ASR) District is a scenic highland district in northeastern Andhra Pradesh, carved out to bring focused welfare, infrastructure, and accessible administration directly to mountain and forest communities.'}
            </p>
            <p className="about-body">
              {te
                ? 'విశాఖపట్నం మరియు తూర్పు గోదావరి ఏజెన్సీ ప్రాంతాలను కలుపుతూ ఏర్పడిన ఈ జిల్లాలో పాడేరు, అరకు లోయ, చింతపల్లి, రంపచోడవరం వంటి ముఖ్య కేంద్రాలు ఉన్నాయి. మన అల్లూరి పోర్టల్ ద్వారా పౌరులు గ్రామీణ సమస్యలను త్వరగా నివేదించగలరు.'
                : 'Spanning the agency belts of Paderu, Rampachodavaram, and Chintoor, the district is renowned for emerald pine valleys, misty coffee plantations, and ancient indigenous traditions. Through the Mana Alluri digital initiative, village citizens connect directly with Mandal and District Officers for rapid grievance resolution and public service delivery.'}
            </p>
            <div className="about-pill-tags">
              <span><ShieldCheck size={14} /> Transparent Governance</span>
              <span><Coffee size={14} /> Araku Arabica Coffee</span>
              <span><Trees size={14} /> Tribal Heritage &amp; Eco-Belt</span>
            </div>
          </article>

          <article id="about-profile" className="about-card about-card-blue">
            <div className="about-card-head">
              <span className="about-ico-badge blue"><Landmark size={20} /></span>
              <div>
                <span className="about-eyebrow">02 · PROFILE OVERVIEW</span>
                <h2>{te ? 'అల్లూరి సీతారామరాజు జిల్లా గురించి' : 'About Alluri Sitharama Raju District'}</h2>
              </div>
            </div>

            <div className="about-profile-split">
              <dl className="about-facts-list">
                <div>
                  <dt>Headquarters</dt>
                  <dd>Paderu</dd>
                </div>
                <div>
                  <dt>Formed On</dt>
                  <dd>4 April 2022</dd>
                </div>
                <div>
                  <dt>Region</dt>
                  <dd>Eastern Ghats, Andhra Pradesh</dd>
                </div>
                <div>
                  <dt>Revenue Divisions</dt>
                  <dd>Paderu, Rampachodavaram, Chintoor</dd>
                </div>
                <div>
                  <dt>Key Towns</dt>
                  <dd>Paderu, Araku, Chintapalli, Rampachodavaram</dd>
                </div>
                <div>
                  <dt>Signature Produce</dt>
                  <dd>GI-Tagged Araku Coffee, Pepper, Turmeric</dd>
                </div>
              </dl>

              <button
                type="button"
                className="about-inline-photo"
                onClick={() =>
                  onPreviewPhoto?.({
                    src: '/images/alluri-hero.jpg',
                    title: 'Alluri Sitharama Raju District',
                    caption: 'Winding green ghat highways and emerald hills connecting Paderu and Araku Valley.'
                  })
                }
              >
                <img src="/images/alluri-hero.jpg" alt="Alluri Sitharama Raju District hills and ghat road" />
                <span className="about-photo-caption">
                  <Camera size={13} /> Scenic Paderu–Araku Ghat Corridor
                </span>
              </button>
            </div>
          </article>
        </section>

        {/* 3. District History & 4. Culture and Traditions */}
        <section className="about-split-2">
          <article id="about-history" className="about-card">
            <div className="about-card-head">
              <span className="about-ico-badge blue"><BookOpen size={20} /></span>
              <div>
                <span className="about-eyebrow">03 · HERITAGE &amp; STRUGGLE</span>
                <h2>{te ? 'జిల్లా చరిత్ర' : 'District History'}</h2>
              </div>
            </div>

            <div className="about-timeline">
              <div className="about-tl-item">
                <span className="tl-year">1879 – 1920s</span>
                <div>
                  <strong>Rampa &amp; Golugonda Agency Legacy</strong>
                  <p>
                    Historically administered as tribal hill agencies, preserving autonomous village governance and forest stewardship across the Eastern Ghats.
                  </p>
                </div>
              </div>
              <div className="about-tl-item">
                <span className="tl-year green">1922 – 1924</span>
                <div>
                  <strong>Rampa Rebellion of Manyam Veerudu</strong>
                  <p>
                    District namesake <strong>Alluri Sitharama Raju</strong> united hill tribes in an iconic anti-colonial struggle across Chintapalli, Krishnadevipeta, and Rampachodavaram.
                  </p>
                </div>
              </div>
              <div className="about-tl-item">
                <span className="tl-year">04 Apr 2022</span>
                <div>
                  <strong>District Formation &amp; Paderu HQ</strong>
                  <p>
                    Established during Andhra Pradesh&apos;s district reorganization to empower remote tribal mandals with dedicated administrative divisions.
                  </p>
                </div>
              </div>
              <div className="about-tl-item">
                <span className="tl-year green">2026</span>
                <div>
                  <strong>Mana Alluri Digital Governance</strong>
                  <p>
                    Modern citizen portal connecting villages directly with Mandal and District Officers for real-time infrastructure and civic problem tracking.
                  </p>
                </div>
              </div>
            </div>
          </article>

          <article id="about-culture" className="about-card">
            <div className="about-card-head">
              <span className="about-ico-badge green"><Sparkles size={20} /></span>
              <div>
                <span className="about-eyebrow">04 · INDIGENOUS HERITAGE</span>
                <h2>{te ? 'సంస్కృతి మరియు సంప్రదాయాలు' : 'Culture and Traditions'}</h2>
              </div>
            </div>

            <button
              type="button"
              className="about-culture-hero"
              onClick={() =>
                onPreviewPhoto?.({
                  src: '/images/alluri-valley.jpg',
                  title: 'Cultural Landscapes of Araku & Paderu',
                  caption: 'Traditional hill hamlets surrounded by emerald coffee and paddy terraces.'
                })
              }
            >
              <img src="/images/alluri-valley.jpg" alt="Cultural hill village valley in Alluri district" />
              <div className="about-culture-overlay">
                <strong>Dhimsa Heritage · Santha Markets · Bamboo Crafts</strong>
                <span>Celebrating Bagata, Valmiki, Konda Dora, Kondh &amp; Koya traditions</span>
              </div>
            </button>

            <div className="about-mini-cards-2">
              <div className="about-mini-box green">
                <Award size={18} />
                <div>
                  <strong>Dhimsa Traditional Dance</strong>
                  <p>Community circle dance performed in colourful traditional attire during weddings and Chaitra celebrations.</p>
                </div>
              </div>
              <div className="about-mini-box blue">
                <Sprout size={18} />
                <div>
                  <strong>Weekly Shandies (Santha)</strong>
                  <p>Vibrant open-air village markets trading forest honey, millets, turmeric, bamboo baskets, and organic spices.</p>
                </div>
              </div>
              <div className="about-mini-box blue">
                <Users size={18} />
                <div>
                  <strong>Tribal Festivals &amp; Folklore</strong>
                  <p>Itukala Panduga (seed festival) and harvest rituals honoring nature, ancestors, and community harmony.</p>
                </div>
              </div>
              <div className="about-mini-box green">
                <Landmark size={18} />
                <div>
                  <strong>Araku Tribal Museum</strong>
                  <p>Showcases clay craftsmanship, hunting &amp; farming tools, musical instruments, and handloom textiles.</p>
                </div>
              </div>
            </div>
          </article>
        </section>

        {/* 5. Geography and Nature */}
        <section id="about-geography" className="about-card about-geo-section">
          <div className="about-card-head">
            <span className="about-ico-badge green"><Mountain size={20} /></span>
            <div>
              <span className="about-eyebrow">05 · EASTERN GHATS ECOLOGY</span>
              <h2>{te ? 'భూగోళం మరియు ప్రకృతి' : 'Geography and Nature'}</h2>
            </div>
          </div>

          <div className="about-geo-banner">
            <img src="/images/alluri-hills.jpg" alt="Waterfalls and lush green forests in Alluri Eastern Ghats" />
            <div className="about-geo-banner-copy">
              <h3>The Green Roof of Andhra Pradesh</h3>
              <p>
                Elevated between 900m and 1,680m across the Eastern Ghats, the district hosts cool micro-climates, dense evergreen &amp; deciduous forest belts, and perennial mountain streams feeding the Machkund, Sileru, and Godavari river basins.
              </p>
            </div>
          </div>

          <div className="about-grid-4">
            <div className="about-feature-tile green">
              <span className="aft-ico"><Mountain size={20} /></span>
              <h3>Eastern Ghats Peaks</h3>
              <p>Includes Jindhagada Peak, Galikonda viewpoint, and Lambasingi — famed as the Kashmir of Andhra Pradesh.</p>
            </div>
            <div className="about-feature-tile blue">
              <span className="aft-ico"><Droplets size={20} /></span>
              <h3>Rivers &amp; Waterfalls</h3>
              <p>Home to Machkund, Sileru, Duduma, Katiki, Chaparai, Kothapalli, and Jalatarangini cascading falls.</p>
            </div>
            <div className="about-feature-tile green">
              <span className="aft-ico"><Trees size={20} /></span>
              <h3>Dense Forest Canopies</h3>
              <p>Silver oak, pine, teak, and medicinal flora spread across Ananthagiri, Chintapalli, and Maredumilli.</p>
            </div>
            <div className="about-feature-tile blue">
              <span className="aft-ico"><Coffee size={20} /></span>
              <h3>Shade-Grown Agroforestry</h3>
              <p>Globally acclaimed organic Araku Arabica coffee cultivated sustainably alongside black pepper.</p>
            </div>
          </div>
        </section>

        {/* 6. Mandals and Villages */}
        <section id="about-mandals" className="about-card">
          <div className="about-mandals-head">
            <div className="about-card-head">
              <span className="about-ico-badge blue"><MapPin size={20} /></span>
              <div>
                <span className="about-eyebrow">06 · ADMINISTRATIVE DIRECTORY</span>
                <h2>{te ? 'మండలాలు మరియు గ్రామాలు' : 'Mandals and Villages'}</h2>
              </div>
            </div>

            <div className="about-filter-pills" role="tablist" aria-label="Filter mandals by zone">
              {[
                { id: 'all', label: 'All Regions' },
                { id: 'paderu', label: 'Paderu Division' },
                { id: 'araku', label: 'Araku & Valley' },
                { id: 'rampa', label: 'Maredumilli & Basin' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={zoneFilter === tab.id ? 'afp-btn active' : 'afp-btn'}
                  onClick={() => setZoneFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="about-mandal-grid">
            {filteredMandals.map((m) => (
              <div key={m.name} className="about-mandal-card">
                <div className="amc-top">
                  <strong>{m.name} Mandal</strong>
                  <span className="amc-badge">{m.zone.toUpperCase()}</span>
                </div>
                <p>{m.role}</p>
                <div className="amc-villages">
                  {m.villages.map((v) => (
                    <span key={v}><HomeIcon size={11} /> {v}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="about-directory-strip">
            <div>
              <strong>Key District Villages &amp; Demo Reference Mandals:</strong>
              <p>
                {portalMandals.slice(0, 8).join(' · ')} · Key Villages: {portalVillages.join(', ')}
              </p>
            </div>
            <div className="about-dir-btns">
              <button type="button" className="about-btn-outline" onClick={() => go('mandals')}>
                Mandals Directory <ArrowRight size={14} />
              </button>
              <button type="button" className="about-btn-outline blue" onClick={() => go('villages')}>
                Villages Directory <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </section>

        {/* 7. Tourism and Development */}
        <section id="about-tourism" className="about-card">
          <div className="about-card-head">
            <span className="about-ico-badge green"><TrendingUpIcon /></span>
            <div>
              <span className="about-eyebrow">07 · DESTINATIONS &amp; PROGRESS</span>
              <h2>{te ? 'పర్యాటకం మరియు అభివృద్ధి' : 'Tourism and Development'}</h2>
            </div>
          </div>

          <div className="about-tourism-gallery">
            {tourismCards.map((item) => (
              <button
                key={item.title}
                type="button"
                className="about-tour-card"
                onClick={() => onPreviewPhoto?.(item)}
              >
                <img src={item.src} alt={item.title} />
                <span className="atc-shade" />
                <span className="atc-tag">{item.tag}</span>
                <div className="atc-copy">
                  <strong>{item.title}</strong>
                  <small>{item.caption}</small>
                </div>
              </button>
            ))}
          </div>

          <div className="about-grid-4">
            <div className="about-dev-card blue">
              <Route size={20} />
              <h3>Ghat Roads &amp; Bridges</h3>
              <p>All-weather rural road widening, ghat safety guardrails, and bridge links across remote hamlets.</p>
            </div>
            <div className="about-dev-card green">
              <Droplets size={20} />
              <h3>Clean Drinking Water</h3>
              <p>Gravity-fed hill spring filtration and household tap connections under Jal Jeevan initiatives.</p>
            </div>
            <div className="about-dev-card blue">
              <GraduationCap size={20} />
              <h3>Tribal Schools &amp; Health</h3>
              <p>Upgraded Ashram residential schools, Paderu Medical College expansion, and mobile health outreach.</p>
            </div>
            <div className="about-dev-card green">
              <HeartPulse size={20} />
              <h3>Digital Civic Redressal</h3>
              <p>Citizens report village problems online, verified at Mandal level and resolved by District Departments.</p>
            </div>
          </div>

          <div className="about-bottom-cta">
            <div>
              <h3>Explore Live Citizen &amp; Development Initiatives</h3>
              <p>View district infrastructure progress or submit a village issue for official review.</p>
            </div>
            <div className="about-dir-btns">
              <button type="button" className="about-btn-green" onClick={() => go('development')}>
                View Development Projects <ArrowRight size={15} />
              </button>
              <button type="button" className="about-btn-blue" onClick={() => go('map')}>
                <MapPin size={15} /> Open District Map
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function TrendingUpIcon() {
  return <Sparkles size={20} />;
}
