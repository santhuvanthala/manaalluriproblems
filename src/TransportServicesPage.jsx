import React, { useState } from 'react';
import {
  ArrowLeft, ArrowRight, Bus, Camera, Clock, Compass, MapPin,
  Mountain, Route, Search, ShieldCheck, Zap
} from 'lucide-react';

const transportCorridors = [
  {
    id: 'araku-vizag',
    zone: 'araku',
    name: 'Araku Valley – Ananthagiri – Visakhapatnam Express',
    teName: 'అరకు లోయ – అనంతగిరి – విశాఖపట్నం బస్సు మార్గం',
    stops: ['Araku Bus Station', 'Padmapuram', 'Borra Gate', 'Ananthagiri', 'Srungavarapukota'],
    frequency: 'Every 30 mins (05:00 AM – 08:30 PM)',
    serviceType: 'APSRTC Pallevelugu & Express / Tourist Coaches',
    note: 'Monsoon fog advisory near Ananthagiri hairpin curves; roadside solar reflectors maintained.'
  },
  {
    id: 'paderu-narsipatnam',
    zone: 'paderu',
    name: 'Paderu HQ – Chintapalli – Narsipatnam Corridor',
    teName: 'పాడేరు – చింతపల్లి – నర్సీపట్నం ఘాట్ మార్గం',
    stops: ['Paderu', 'Hukumpeta', 'Chintapalli', 'Lambasingi', 'Narsipatnam'],
    frequency: 'Every 45 mins (05:30 AM – 07:30 PM)',
    serviceType: 'APSRTC Rural & Hill Shuttle Buses',
    note: 'Connects district headquarters Paderu with Lambasingi misty ghats and medical centers.'
  },
  {
    id: 'paderu-araku',
    zone: 'paderu',
    name: 'Paderu – Dumbriguda – Araku Inter-Mandal Link',
    teName: 'పాడేరు – డుంబ్రిగుడ – అరకు మండల అనుసంధానం',
    stops: ['Paderu', 'G. Madugula', 'Dumbriguda', 'Chaparai', 'Araku Valley'],
    frequency: 'Hourly Service (06:00 AM – 06:30 PM)',
    serviceType: 'Tribal Village Feeder & Market Shandy Buses',
    note: 'Increased bus frequency on weekly Santha market days for farmer produce transport.'
  },
  {
    id: 'rampa-maredumilli',
    zone: 'rampa',
    name: 'Rampachodavaram – Maredumilli – Chintoor Forest Highway',
    teName: 'రంపచోడవరం – మారేడుమిల్లి – చింతూరు అటవీ రహదారి',
    stops: ['Rampachodavaram', 'Maredumilli', 'Valamuru', 'Sokuleru', 'Chintoor'],
    frequency: 'Hourly Service (05:45 AM – 06:00 PM)',
    serviceType: 'Forest Eco-Belt & Agency Express Services',
    note: 'Culvert strengthening and solar lighting along Maredumilli–Chintoor highland stretch.'
  },
  {
    id: 'munchangiputtu-link',
    zone: 'araku',
    name: 'Munchangiputtu – Jolaput – Araku Valley Route',
    teName: 'ముంచంగిపుట్టు – జోలాపుట్ – అరకు లోయ మార్గం',
    stops: ['Munchangiputtu', 'Matsyagundam', 'Jolaput', 'Kilagada', 'Araku'],
    frequency: '6 Daily Round Trips',
    serviceType: 'Remote Hamlet Connectivity Buses',
    note: 'Dedicated morning and evening school & market shuttle trips for border villages.'
  },
  {
    id: 'devipatnam-rajahmundry',
    zone: 'rampa',
    name: 'Devipatnam – Addateegala – Godavari Basin Link',
    teName: 'దేవీపట్నం – అడ్డతీగల – గోదావరి పరివాహక మార్గం',
    stops: ['Devipatnam', 'Gangavaram', 'Addateegala', 'Yeleswaram', 'Rajahmundry'],
    frequency: 'Every 60 mins (05:30 AM – 07:00 PM)',
    serviceType: 'Basin Corridor Express & Ferry Feeders',
    note: 'Links Papi Hills river terminals and Addateegala mandal road network.'
  }
];

export default function TransportServicesPage({ te, go, session, onPreviewPhoto }) {
  const [zone, setZone] = useState('all');
  const [search, setSearch] = useState('');

  const zoneTabs = [
    { id: 'all', label: te ? 'అన్ని మార్గాలు' : 'All Corridors' },
    { id: 'paderu', label: te ? 'పాడేరు డివిజన్' : 'Paderu HQ Belt' },
    { id: 'araku', label: te ? 'అరకు లోయ' : 'Araku & Valley' },
    { id: 'rampa', label: te ? 'రంపచోడవరం & మారేడుమిల్లి' : 'Rampa & Maredumilli' }
  ];

  const visibleRoutes = transportCorridors.filter((r) => {
    const matchZone = zone === 'all' || r.zone === zone;
    const q = search.trim().toLowerCase();
    const matchText =
      !q ||
      r.name.toLowerCase().includes(q) ||
      r.teName.toLowerCase().includes(q) ||
      r.stops.some((s) => s.toLowerCase().includes(q));
    return matchZone && matchText;
  });

  return (
    <div className="about-page-root">
      {/* Full-Width Green & Blue Hero Banner */}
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
              <Bus size={14} />
              <span>{te ? 'రవాణా సేవలు · ఘాట్ రోడ్లు & బస్సులు' : 'TRANSPORT SERVICES · ROADS & INFRASTRUCTURE'}</span>
            </span>
          </div>

          <div className="about-hero-grid">
            <div className="about-hero-copy">
              <h1>
                {te ? 'రవాణా సేవలు, బస్సు మార్గాలు మరియు ఘాట్ రోడ్లు' : 'Transport Services & District Road Network'}
              </h1>
              <p>
                {te
                  ? 'పాడేరు, అరకు లోయ, చింతపల్లి మరియు రంపచోడవరం మండలాలను అనుసంధానించే బస్సు సమయాలు, ఘాట్ రోడ్డు వివరాలు మరియు మౌలిక సదుపాయాల సమాచారం.'
                  : 'Explore APSRTC hill bus corridors, market shandy shuttles, Eastern Ghats road infrastructure, and bridge connectivity links across Alluri Sitharama Raju District.'}
              </p>
              <div className="about-hero-actions">
                {session?.role !== 'officer' && (
                  <button type="button" className="about-btn-green" onClick={() => go('report')}>
                    <span>{te ? 'రోడ్డు / రవాణా సమస్య నివేదించండి' : 'Report Road or Bus Issue'}</span>
                    <ArrowRight size={16} />
                  </button>
                )}
                <button type="button" className="about-btn-blue" onClick={() => go('development')}>
                  <Route size={16} />
                  <span>{te ? 'రోడ్డు అభివృద్ధి పనులు' : 'Road & Bridge Works'}</span>
                </button>
              </div>
            </div>

            <div className="about-hero-kpis">
              <div className="about-kpi-glass">
                <Bus size={22} className="ak-green" />
                <strong>{transportCorridors.length} Major</strong>
                <span>{te ? 'ప్రధాన బస్సు మార్గాలు' : 'Ghat Bus Corridors'}</span>
              </div>
              <div className="about-kpi-glass">
                <Clock size={22} className="ak-blue" />
                <strong>30–60 Min</strong>
                <span>{te ? 'బస్సుల వ్యవధి' : 'Peak Corridor Frequency'}</span>
              </div>
              <div className="about-kpi-glass">
                <Mountain size={22} className="ak-green" />
                <strong>900m+</strong>
                <span>{te ? 'ఘాట్ ఎత్తు' : 'Eastern Ghats Terrain'}</span>
              </div>
              <div className="about-kpi-glass">
                <ShieldCheck size={22} className="ak-blue" />
                <strong>24x7 Safety</strong>
                <span>{te ? 'ఘాట్ రోడ్డు భద్రత' : 'Roadway Monitoring'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="about-container about-sections-stack">
        {/* Visual Banner + Road Safety Highlights */}
        <section className="about-card">
          <div className="about-geo-banner">
            <img
              src="/images/alluri-hero.jpg"
              alt="Alluri Sitharama Raju District winding mountain ghat road"
              style={{ cursor: 'pointer' }}
              onClick={() =>
                onPreviewPhoto?.({
                  src: '/images/alluri-hero.jpg',
                  title: 'Alluri Ghat Road Corridor',
                  caption: 'All-weather mountain highways connecting rural hamlets and mandal headquarters.'
                })
              }
            />
            <div className="about-geo-banner-copy">
              <h3>Connecting Remote Tribal Hamlets &amp; Market Hubs</h3>
              <p>
                Reliable transport is vital across Alluri&apos;s hilly terrain. Priority initiatives focus on all-weather BT &amp; CC roads, landslide protection walls, valley culverts, solar-blinker safety signage, and student/farmer bus shuttles.
              </p>
              <div style={{ marginTop: 6 }}>
                <button
                  type="button"
                  className="about-btn-green"
                  onClick={() =>
                    onPreviewPhoto?.({
                      src: '/images/alluri-hero.jpg',
                      title: 'Alluri Ghat Road Network',
                      caption: 'Mountain bus and rural transit corridor in Eastern Ghats.'
                    })
                  }
                >
                  <Camera size={15} /> Preview Ghat Corridor Photo
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Corridor Filter & Search */}
        <section className="about-card">
          <div className="schemes-toolbar-row">
            <div className="about-filter-pills" role="tablist" aria-label="Filter transport corridors">
              {zoneTabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={zone === t.id ? 'afp-btn active' : 'afp-btn'}
                  onClick={() => setZone(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="schemes-search-box">
              <Search size={16} />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={te ? 'గ్రామం లేదా బస్సు మార్గం వెతకండి...' : 'Search mandal, town, or route stop...'}
              />
            </div>
          </div>

          <div className="transport-routes-grid">
            {visibleRoutes.map((r) => (
              <article key={r.id} className="transport-route-card">
                <div className="trc-head">
                  <span className="trc-icon"><Bus size={19} /></span>
                  <div>
                    <span className="amc-badge">{r.zone.toUpperCase()}</span>
                    <h3>{te ? r.teName : r.name}</h3>
                  </div>
                </div>

                <div className="trc-meta">
                  <span><Clock size={14} /> <strong>Schedule:</strong> {r.frequency}</span>
                  <span><Compass size={14} /> <strong>Service:</strong> {r.serviceType}</span>
                </div>

                <div className="amc-villages">
                  {r.stops.map((st) => (
                    <span key={st}><MapPin size={11} /> {st}</span>
                  ))}
                </div>

                <p className="trc-note">{r.note}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Bottom Infrastructure & Action Cards */}
        <section className="about-card">
          <div className="schemes-steps-3">
            <div className="about-feature-tile green">
              <span className="aft-ico"><Route size={19} /></span>
              <h3>Road &amp; Culvert Repairs</h3>
              <p>Spot potholes, landslide debris, or damaged hill culverts? Submit GPS location &amp; photo for immediate engineering review.</p>
            </div>
            <div className="about-feature-tile blue">
              <span className="aft-ico"><Zap size={19} /></span>
              <h3>Ghat Highway Solar Lighting</h3>
              <p>High-visibility LED reflectors and solar street masts at foggy curves in Ananthagiri, Lambasingi, and Maredumilli.</p>
            </div>
            <div className="about-feature-tile green">
              <span className="aft-ico"><Bus size={19} /></span>
              <h3>Student &amp; Shandy Shuttles</h3>
              <p>Request additional village bus stops or school-hour timings through the citizen grievance workflow.</p>
            </div>
          </div>

          <div className="about-bottom-cta">
            <div>
              <h3>Need Road Repair or Bus Connectivity Support?</h3>
              <p>Log a concern directly or inspect active complaint points on the district map.</p>
            </div>
            <div className="about-dir-btns">
              {session?.role !== 'officer' && (
                <button type="button" className="about-btn-green" onClick={() => go('report')}>
                  File Road / Transport Grievance <ArrowRight size={15} />
                </button>
              )}
              <button type="button" className="about-btn-blue" onClick={() => go('map')}>
                <MapPin size={15} /> Open Problem Map
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
