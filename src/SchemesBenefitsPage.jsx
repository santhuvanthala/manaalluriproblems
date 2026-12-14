import React, { useState } from 'react';
import {
  ArrowLeft, ArrowRight, BadgeCheck, BookOpen, Building2, CheckCircle2,
  Coffee, FileCheck2, GraduationCap, HeartPulse, Home as HomeIcon, Landmark,
  Leaf, Search, ShieldCheck, Sprout, Users, X
} from 'lucide-react';

const schemesCatalog = [
  {
    id: 'rythu',
    category: 'agriculture',
    catLabel: 'Agriculture',
    title: 'Rythu Bharosa – Farmer Investment Support',
    teTitle: 'రైతు భరోసా – రైతు పెట్టుబడి సహాయం',
    benefit: '₹13,500 / Year Financial Assistance',
    image: '/images/scheme-rythu.jpg',
    fallbackImage: '/images/alluri-valley.jpg',
    summary: 'Annual direct benefit support for small, marginal, and tribal forest-rights (ROFR) cultivators across Araku, Paderu, and Chintapalli.',
    eligibility: [
      'Resident cultivating farmer or valid ROFR patta holder in ASR District',
      'Active Aadhaar-seeded bank account for DBT transfer',
      'Verified crop & land record at Village Secretariat (Sachivalayam)'
    ],
    documents: ['Aadhaar Card', 'ROFR / Land Pattadar Passbook', 'Bank Account Passbook', 'Mobile Number']
  },
  {
    id: 'housing',
    category: 'housing',
    catLabel: 'Housing',
    title: 'Housing for All (Indiramma / Rural Pucca Houses)',
    teTitle: 'అందరికీ ఇల్లు – గృహ నిర్మాణ పథకం',
    benefit: 'House Site + Construction Grant',
    image: '/images/scheme-housing.jpg',
    fallbackImage: '/images/alluri-hero.jpg',
    summary: 'Safe, weather-resilient permanent housing support designed for rural and highland families in mountain mandals.',
    eligibility: [
      'Houseless family or household living in temporary kutcha shelter',
      'Valid white ration card / household income verification',
      'Not having availed any prior permanent housing scheme benefit'
    ],
    documents: ['Aadhaar Card', 'Ration Card', 'Income & Caste Certificate', 'Bank Details']
  },
  {
    id: 'vidya',
    category: 'education',
    catLabel: 'Education',
    title: 'Vidya Deevena & Tribal Education Support',
    teTitle: 'విద్యా దీవెన – విద్యార్థుల ఫీజు రీయింబర్స్‌మెంట్',
    benefit: '100% Tuition Fee Reimbursement',
    image: '/images/scheme-vidya.jpg',
    fallbackImage: '/images/alluri-hills.jpg',
    summary: 'Complete post-matric tuition and hostel scholarship support empowering tribal and rural youth for higher studies.',
    eligibility: [
      'Enrolled in ITI, Polytechnic, Degree, Engineering, or PG courses',
      'Annual family income within prescribed government threshold',
      'Minimum 75% college attendance verified via biometric portal'
    ],
    documents: ['Student & Mother Aadhaar', 'College Bonafide', 'Caste & Income Certificate', 'Bank Passbook']
  },
  {
    id: 'pension',
    category: 'welfare',
    catLabel: 'Social Security',
    title: 'NTR Bharosa / Social Security Pensions',
    teTitle: 'సామాజిక భద్రతా పెన్షన్ పథకం',
    benefit: 'Monthly Doorstep Pension',
    image: '/images/scheme-pension.jpg',
    fallbackImage: '/images/hero-banner.jpg',
    summary: 'Monthly financial security delivered directly to senior citizens, widows, differently-abled citizens, and traditional artisans.',
    eligibility: [
      'Senior citizens (60+ yrs; 50+ yrs for ST communities as per norms)',
      'Widows, single women, or citizens with certified 40%+ disability',
      'Verified family income and household record at Grama Sachivalayam'
    ],
    documents: ['Aadhaar Card', 'Age / Disability Proof (SADAREM)', 'Rice Card', 'Passport Photo']
  },
  {
    id: 'arogya',
    category: 'health',
    catLabel: 'Healthcare',
    title: 'Dr. NTR Vaidyaseva & Tribal Health Coverage',
    teTitle: 'వైద్యసేవ – నగదు రహిత వైద్య సహాయం',
    benefit: 'Cashless Specialist Hospital Care',
    image: '/images/alluri-hills.jpg',
    fallbackImage: '/images/hero-banner.jpg',
    summary: 'Cashless secondary and tertiary medical treatment, maternal nutrition support, and emergency transport across Paderu & regional hospitals.',
    eligibility: [
      'Families holding valid white ration / health eligibility card',
      'Pregnant women & infants covered under maternal nutrition kits',
      'Cashless treatment at empaneled network hospitals'
    ],
    documents: ['Health Card / Rice Card', 'Aadhaar Card', 'Medical Referral Note']
  },
  {
    id: 'coffee-spice',
    category: 'agriculture',
    catLabel: 'Tribal Livelihood',
    title: 'Araku Coffee, Pepper & Girijan Cooperative Support',
    teTitle: 'అరకు కాఫీ & గిరిజన సహకార ప్రోత్సాహం',
    benefit: 'MSP Procurement + Drip Subsidy',
    image: '/images/alluri-valley.jpg',
    fallbackImage: '/images/alluri-hills.jpg',
    summary: 'Minimum Support Price procurement, pulping units, and organic shade-coffee plantation grants through ITDA & GCC.',
    eligibility: [
      'Tribal coffee & spice cultivators registered with ITDA / GCC',
      'Cultivation in designated Eastern Ghats agency mandals',
      'Verified grower passbook for pulping & fair-price procurement'
    ],
    documents: ['GCC Grower Card', 'Aadhaar Card', 'Bank Account Details']
  }
];

export default function SchemesBenefitsPage({ te, go, session }) {
  const [catFilter, setCatFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedScheme, setSelectedScheme] = useState(null);

  const categoriesList = [
    { id: 'all', label: te ? 'అన్ని పథకాలు' : 'All Schemes' },
    { id: 'agriculture', label: te ? 'వ్యవసాయం & జీవనోపాధి' : 'Agriculture & Livelihood' },
    { id: 'education', label: te ? 'విద్య' : 'Education' },
    { id: 'housing', label: te ? 'గృహ నిర్మాణం' : 'Housing' },
    { id: 'welfare', label: te ? 'పెన్షన్ & సంక్షేమం' : 'Pensions & Welfare' },
    { id: 'health', label: te ? 'ఆరోగ్యం' : 'Healthcare' }
  ];

  const filteredSchemes = schemesCatalog.filter((s) => {
    const matchCat = catFilter === 'all' || s.category === catFilter;
    const q = search.trim().toLowerCase();
    const matchText =
      !q ||
      s.title.toLowerCase().includes(q) ||
      s.teTitle.toLowerCase().includes(q) ||
      s.summary.toLowerCase().includes(q) ||
      s.benefit.toLowerCase().includes(q);
    return matchCat && matchText;
  });

  return (
    <div className="about-page-root">
      {/* Full-Width Green & Blue Hero Banner */}
      <section className="about-hero-banner schemes-hero-banner">
        <div className="about-hero-bg" />
        <div className="about-hero-overlay" />
        <div className="about-container about-hero-inner">
          <div className="about-hero-top">
            <button type="button" className="about-back-btn" onClick={() => go('home')}>
              <ArrowLeft size={16} />
              <span>{te ? 'హోమ్ పేజీకి తిరిగి వెళ్ళండి' : 'Back to Home'}</span>
            </button>
            <span className="about-official-pill">
              <Landmark size={14} />
              <span>{te ? 'మన అల్లూరి · ప్రభుత్వ పథకాలు & ప్రయోజనాలు' : 'CITIZEN WELFARE · SCHEMES & BENEFITS'}</span>
            </span>
          </div>

          <div className="about-hero-grid">
            <div className="about-hero-copy">
              <h1>
                {te ? 'ప్రభుత్వ పథకాలు మరియు ప్రజా ప్రయోజనాలు' : 'Government Schemes & Citizen Benefits'}
              </h1>
              <p>
                {te
                  ? 'అల్లూరి సీతారామరాజు జిల్లాలోని రైతులు, విద్యార్థులు, మహిళలు మరియు వృద్ధుల కోసం అందుబాటులో ఉన్న ముఖ్య సంక్షేమ పథకాలు, అర్హతలు మరియు అవసరమైన పత్రాల పూర్తి వివరాలు.'
                  : 'Explore state, tribal welfare, and central benefit programs available across Alluri Sitharama Raju District — covering farmer investment support, student scholarships, rural housing, healthcare, and social security pensions.'}
              </p>
              <div className="about-hero-actions">
                {session?.role !== 'officer' && (
                  <button type="button" className="about-btn-green" onClick={() => go('report')}>
                    <span>{te ? 'పథకం సమస్య నివేదించండి' : 'Report a Scheme Issue'}</span>
                    <ArrowRight size={16} />
                  </button>
                )}
                <button type="button" className="about-btn-blue" onClick={() => go('track')}>
                  <Search size={16} />
                  <span>{te ? 'దరఖాస్తు / ఫిర్యాదు ట్రాక్' : 'Track Application Status'}</span>
                </button>
              </div>
            </div>

            <div className="about-hero-kpis">
              <div className="about-kpi-glass">
                <Landmark size={22} className="ak-green" />
                <strong>{schemesCatalog.length} Flagship</strong>
                <span>{te ? 'ప్రముఖ పథకాలు' : 'Welfare Programs'}</span>
              </div>
              <div className="about-kpi-glass">
                <Sprout size={22} className="ak-blue" />
                <strong>₹13,500 / Yr</strong>
                <span>{te ? 'రైతు భరోసా సహాయం' : 'Rythu Bharosa Grant'}</span>
              </div>
              <div className="about-kpi-glass">
                <GraduationCap size={22} className="ak-green" />
                <strong>100% Tuition</strong>
                <span>{te ? 'విద్యా దీవెన కవరేజ్' : 'Vidya Deevena Cover'}</span>
              </div>
              <div className="about-kpi-glass">
                <ShieldCheck size={22} className="ak-blue" />
                <strong>Sachivalayam</strong>
                <span>{te ? 'గ్రామ సచివాలయ సేవలు' : 'Village Desk Verification'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Full-Width Content Container */}
      <div className="about-container about-sections-stack">
        {/* Search & Filter Toolbar */}
        <section className="about-card schemes-toolbar-card">
          <div className="schemes-toolbar-row">
            <div className="about-filter-pills" role="tablist" aria-label="Filter welfare schemes">
              {categoriesList.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={catFilter === c.id ? 'afp-btn active' : 'afp-btn'}
                  onClick={() => setCatFilter(c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="schemes-search-box">
              <Search size={16} />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={te ? 'పథకం పేరు లేదా ప్రయోజనం వెతకండి...' : 'Search schemes, benefits, or keywords...'}
              />
            </div>
          </div>
        </section>

        {/* Schemes Cards Grid */}
        <section className="schemes-cards-grid">
          {filteredSchemes.length === 0 ? (
            <div className="about-card schemes-empty-box">
              <p>No schemes matched &ldquo;{search}&rdquo;. Try another keyword or clear the filter.</p>
              <button
                type="button"
                className="about-btn-outline"
                onClick={() => {
                  setCatFilter('all');
                  setSearch('');
                }}
              >
                Show All Schemes
              </button>
            </div>
          ) : (
            filteredSchemes.map((s) => (
              <article key={s.id} className="scheme-detail-card">
                <div className="sdc-media">
                  <img
                    src={s.image}
                    alt={s.title}
                    onError={(e) => {
                      if (e.currentTarget.src !== window.location.origin + s.fallbackImage) {
                        e.currentTarget.src = s.fallbackImage;
                      }
                    }}
                  />
                  <span className="sdc-cat-pill">{s.catLabel}</span>
                  <span className="sdc-benefit-pill">{s.benefit}</span>
                </div>

                <div className="sdc-body">
                  <h3>{te ? s.teTitle : s.title}</h3>
                  <p>{s.summary}</p>

                  <div className="sdc-list-block">
                    <strong><BadgeCheck size={14} /> Key Eligibility</strong>
                    <ul>
                      {s.eligibility.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="sdc-docs-row">
                    {s.documents.map((doc) => (
                      <span key={doc}>{doc}</span>
                    ))}
                  </div>

                  <div className="sdc-actions">
                    <button
                      type="button"
                      className="about-btn-green"
                      onClick={() => setSelectedScheme(s)}
                    >
                      <span>{te ? 'వివరాలు & దరఖాస్తు విధానం' : 'Eligibility & How to Apply'}</span>
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              </article>
            ))
          )}
        </section>

        {/* 3-Step Application & Citizen Support Band */}
        <section className="about-card">
          <div className="about-card-head">
            <span className="about-ico-badge blue"><FileCheck2 size={20} /></span>
            <div>
              <span className="about-eyebrow">CITIZEN APPLICATION GUIDE</span>
              <h2>{te ? 'పథకాలకు దరఖాస్తు చేసుకునే విధానం' : 'How to Apply & Verify Eligibility'}</h2>
            </div>
          </div>

          <div className="schemes-steps-3">
            <div className="about-feature-tile green">
              <span className="aft-ico"><Users size={19} /></span>
              <h3>1. Visit Village Sachivalayam</h3>
              <p>Carry your Aadhaar, Rice Card, and Bank Passbook to your nearest Grama / Ward Sachivalayam Welfare Assistant.</p>
            </div>
            <div className="about-feature-tile blue">
              <span className="aft-ico"><CheckCircle2 size={19} /></span>
              <h3>2. Biometric &amp; Document Verification</h3>
              <p>Digital volunteers verify household records, ROFR pattas, or student certificates and upload your application.</p>
            </div>
            <div className="about-feature-tile green">
              <span className="aft-ico"><Landmark size={19} /></span>
              <h3>3. Direct Benefit &amp; Grievance Desk</h3>
              <p>Approved grants transfer directly to seeded bank accounts. Facing delays? Report immediately via Mana Alluri.</p>
            </div>
          </div>

          <div className="about-bottom-cta">
            <div>
              <h3>Need Assistance or Facing Scheme Delay?</h3>
              <p>This informational preview helps guide citizens; verify final official deadlines at your Mandal Parishad or Sachivalayam office.</p>
            </div>
            <div className="about-dir-btns">
              {session?.role !== 'officer' && (
                <button type="button" className="about-btn-green" onClick={() => go('report')}>
                  Submit Scheme Grievance <ArrowRight size={15} />
                </button>
              )}
              <button type="button" className="about-btn-blue" onClick={() => go('about')}>
                <Leaf size={15} /> About the District
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Interactive Scheme Detail Modal */}
      {selectedScheme && (
        <div className="photo-modal" onClick={() => setSelectedScheme(null)} role="dialog" aria-label={selectedScheme.title}>
          <div className="photo-modal-box scheme-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="photo-modal-head">
              <strong>{te ? selectedScheme.teTitle : selectedScheme.title}</strong>
              <button onClick={() => setSelectedScheme(null)} aria-label="Close modal"><X size={18} /></button>
            </div>
            <div className="scheme-modal-body">
              <span className="sdc-modal-badge">{selectedScheme.catLabel} · {selectedScheme.benefit}</span>
              <p>{selectedScheme.summary}</p>
              <div className="scheme-modal-cols">
                <div>
                  <h4>Eligibility Checklist</h4>
                  <ul>
                    {selectedScheme.eligibility.map((item) => (
                      <li key={item}><CheckCircle2 size={14} /> {item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>Required Documents</h4>
                  <ul>
                    {selectedScheme.documents.map((doc) => (
                      <li key={doc}><BookOpen size={14} /> {doc}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="scheme-modal-foot">
                {session?.role !== 'officer' && (
                  <button
                    type="button"
                    className="about-btn-green"
                    onClick={() => {
                      setSelectedScheme(null);
                      go('report');
                    }}
                  >
                    Report Issue with This Scheme <ArrowRight size={15} />
                  </button>
                )}
                <button type="button" className="about-btn-outline blue" onClick={() => setSelectedScheme(null)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
