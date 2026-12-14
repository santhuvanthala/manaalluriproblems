import React, { useState } from 'react';
import {
  ArrowLeft, ArrowRight, Building2, CheckCircle2, Clock, Headphones,
  Landmark, Leaf, MapPin, Phone, PhoneCall, Send, ShieldCheck, Users
} from 'lucide-react';
import { mandals } from './data.js';

const FEEDBACK_KEY = 'manaAlluriContactMessages_v1';

export default function ContactPage({ te, go, session, notify }) {
  const [form, setForm] = useState({
    name: session?.name || '',
    contact: session?.mobile || session?.email || '',
    mandal: session?.mandal || mandals[0],
    topic: 'General Query',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);
  const [recentMessages, setRecentMessages] = useState(() => {
    try {
      const raw = localStorage.getItem(FEEDBACK_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const submitMessage = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = 'Enter your name';
    if (!form.contact.trim()) errs.contact = 'Enter mobile number or email';
    if (form.message.trim().length < 10) errs.message = 'Please enter at least 10 characters';
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const record = {
      id: `MSG-${Date.now().toString().slice(-5)}`,
      ...form,
      mandal: form.mandal.split(' (')[0],
      time: new Date().toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
    };
    const next = [record, ...recentMessages].slice(0, 5);
    setRecentMessages(next);
    try {
      localStorage.setItem(FEEDBACK_KEY, JSON.stringify(next));
    } catch {}
    setSubmitted(record);
    setForm((prev) => ({ ...prev, message: '' }));
    notify?.(`Demo feedback saved (${record.id}).`);
  };

  const helplines = [
    { num: '112', label: te ? 'అత్యవసర సహాయం' : 'Unified Emergency', sub: 'Police, Fire & Rescue (24x7)', tone: 'blue' },
    { num: '1967', label: te ? 'పౌర ఫిర్యాదుల హెల్ప్‌లైన్' : 'Citizen Grievance Line', sub: 'Civic & Welfare Desk', tone: 'green' },
    { num: '108', label: te ? 'వైద్య అత్యవసర సేవ' : 'Medical Ambulance', sub: 'Emergency Health Transport', tone: 'blue' },
    { num: '104', label: te ? 'ఆరోగ్య సలహా' : 'Health Advisory', sub: 'Doctor Consultation & Support', tone: 'green' }
  ];

  const offices = [
    {
      title: 'District Collectorate & ITDA Office',
      place: 'Paderu (District Headquarters)',
      hours: 'Mon – Sat · 10:00 AM to 5:00 PM',
      note: 'Public grievance cell, district administration, and Mandal coordination desk (demo reference).'
    },
    {
      title: 'Sub-Collector & ITDA Complex',
      place: 'Rampachodavaram Division',
      hours: 'Mon – Sat · 10:00 AM to 5:00 PM',
      note: 'Tribal welfare, forest corridor roads, and village secretariat coordination (demo reference).'
    },
    {
      title: 'Araku Valley Mandal Parishad Office',
      place: 'Araku Valley Mandal',
      hours: 'Mon – Sat · 10:00 AM to 5:00 PM',
      note: 'Mandal verification desk, drinking water works, and agriculture support (demo reference).'
    }
  ];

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
              <Headphones size={14} />
              <span>{te ? 'సంప్రదించండి · పౌర సహాయ కేంద్రం' : 'CITIZEN SUPPORT · CONTACT HELPDESK'}</span>
            </span>
          </div>

          <div className="about-hero-grid">
            <div className="about-hero-copy">
              <h1>{te ? 'మమ్మల్ని సంప్రదించండి & సహాయ కేంద్రాలు' : 'Contact Us & District Support Desk'}</h1>
              <p>
                {te
                  ? 'మన అల్లూరి పోర్టల్ బృందానికి మీ అభిప్రాయాలు పంపండి లేదా పాడేరు, అరకు మరియు రంపచోడవరం సహాయ కేంద్రాల సమాచారాన్ని చూడండి.'
                  : 'Reach the Mana Alluri demonstration support desk, review citizen helplines and division office contacts, or share portal feedback.'}
              </p>
              <div className="about-hero-actions">
                {session?.role !== 'officer' && (
                  <button type="button" className="about-btn-green" onClick={() => go('report')}>
                    <span>{te ? 'గ్రామ సమస్య నివేదించండి' : 'File a Grievance'}</span>
                    <ArrowRight size={16} />
                  </button>
                )}
                <button type="button" className="about-btn-blue" onClick={() => go('track')}>
                  <PhoneCall size={16} />
                  <span>{te ? 'ఫిర్యాదు స్థితి ట్రాక్' : 'Track Complaint'}</span>
                </button>
              </div>
            </div>

            <div className="about-hero-kpis">
              <div className="about-kpi-glass">
                <Phone size={22} className="ak-green" />
                <strong>112 / 1967</strong>
                <span>{te ? 'అత్యవసర & పౌర లైన్లు' : 'Emergency & Civic Lines'}</span>
              </div>
              <div className="about-kpi-glass">
                <Landmark size={22} className="ak-blue" />
                <strong>Paderu HQ</strong>
                <span>{te ? 'కలెక్టరేట్ కేంద్రం' : 'Collectorate Helpdesk'}</span>
              </div>
              <div className="about-kpi-glass">
                <Clock size={22} className="ak-green" />
                <strong>10 AM – 5 PM</strong>
                <span>{te ? 'కార్యాలయ వేళలు' : 'Office Desk Hours'}</span>
              </div>
              <div className="about-kpi-glass">
                <ShieldCheck size={22} className="ak-blue" />
                <strong>Local Demo</strong>
                <span>{te ? 'బ్రౌజర్‌లో సందేశాలు' : 'Saved in Browser Storage'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="about-container about-sections-stack">
        <div className="about-split-2">
          {/* Left: Interactive Feedback / Message Form */}
          <article className="about-card about-card-emerald">
            <div className="about-card-head">
              <span className="about-ico-badge green"><Send size={20} /></span>
              <div>
                <span className="about-eyebrow">DIRECT MESSAGE DESK</span>
                <h2>{te ? 'సందేశం / అభిప్రాయం పంపండి' : 'Send Feedback or Inquiry'}</h2>
              </div>
            </div>

            <div className="contact-demo-note">
              <ShieldCheck size={16} />
              <span>Frontend demonstration only — messages stay stored locally in your browser and are not transmitted to government offices.</span>
            </div>

            {submitted && (
              <div className="contact-success-banner">
                <CheckCircle2 size={18} />
                <div>
                  <strong>Message saved locally ({submitted.id})</strong>
                  <small>Topic: {submitted.topic} · {submitted.mandal} · {submitted.time}</small>
                </div>
              </div>
            )}

            <form className="contact-form-grid" onSubmit={submitMessage} noValidate>
              <label className="field">
                <span>Your Name *</span>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter your full name"
                />
                {errors.name && <small className="field-error">{errors.name}</small>}
              </label>

              <label className="field">
                <span>Mobile or Email *</span>
                <input
                  value={form.contact}
                  onChange={(e) => setForm({ ...form, contact: e.target.value })}
                  placeholder="9876543210 or email"
                />
                {errors.contact && <small className="field-error">{errors.contact}</small>}
              </label>

              <label className="field">
                <span>Mandal</span>
                <select value={form.mandal} onChange={(e) => setForm({ ...form, mandal: e.target.value })}>
                  {mandals.map((m) => (
                    <option key={m} value={m}>{m.split(' (')[0]}</option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span>Topic</span>
                <select value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })}>
                  <option>General Query</option>
                  <option>Grievance Follow-up</option>
                  <option>Scheme Guidance</option>
                  <option>Portal Feedback</option>
                </select>
              </label>

              <label className="field field-wide">
                <span>Message *</span>
                <textarea
                  rows="4"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Write your question, suggestion, or feedback..."
                />
                {errors.message && <small className="field-error">{errors.message}</small>}
              </label>

              <div className="field-wide" style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button type="submit" className="about-btn-green">
                  <Send size={15} />
                  <span>{te ? 'సందేశం పంపండి' : 'Submit Message'}</span>
                </button>
              </div>
            </form>

            {recentMessages.length > 0 && (
              <div className="contact-recent-box">
                <strong>Recent Demo Messages ({recentMessages.length})</strong>
                {recentMessages.map((msg) => (
                  <div key={msg.id} className="contact-recent-row">
                    <div>
                      <strong>{msg.topic} · {msg.mandal}</strong>
                      <small>{msg.message}</small>
                    </div>
                    <span>{msg.time}</span>
                  </div>
                ))}
              </div>
            )}
          </article>

          {/* Right: Offices & Helplines */}
          <div className="contact-right-stack">
            <article className="about-card about-card-blue">
              <div className="about-card-head">
                <span className="about-ico-badge blue"><PhoneCall size={20} /></span>
                <div>
                  <span className="about-eyebrow">TOLL-FREE &amp; EMERGENCY NUMBERS</span>
                  <h2>{te ? 'ముఖ్య హెల్ప్‌లైన్ నంబర్లు' : 'Citizen Helplines'}</h2>
                </div>
              </div>

              <div className="about-mini-cards-2">
                {helplines.map((h) => (
                  <div key={h.num} className={`about-mini-box ${h.tone}`}>
                    <Phone size={18} />
                    <div>
                      <strong>{h.num} · {h.label}</strong>
                      <p>{h.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <article className="about-card">
              <div className="about-card-head">
                <span className="about-ico-badge green"><Building2 size={20} /></span>
                <div>
                  <span className="about-eyebrow">DIVISIONAL OFFICES</span>
                  <h2>{te ? 'జిల్లా & డివిజన్ కార్యాలయాలు' : 'District & Mandal Desk Directory'}</h2>
                </div>
              </div>

              <div className="contact-office-list">
                {offices.map((o) => (
                  <div key={o.title} className="contact-office-card">
                    <div className="coc-top">
                      <strong>{o.title}</strong>
                      <span className="amc-badge">{o.place}</span>
                    </div>
                    <small><Clock size={12} /> {o.hours}</small>
                    <p>{o.note}</p>
                  </div>
                ))}
              </div>

              <div className="about-directory-strip">
                <div>
                  <strong>Explore More District Portals</strong>
                  <p>View district geography, mandal directory, or problem categories.</p>
                </div>
                <div className="about-dir-btns">
                  <button type="button" className="about-btn-outline" onClick={() => go('about')}>
                    <Leaf size={14} /> About District
                  </button>
                  <button type="button" className="about-btn-outline blue" onClick={() => go('map')}>
                    <MapPin size={14} /> District Map
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}
