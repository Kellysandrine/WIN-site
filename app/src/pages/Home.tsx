import CommunicationPartners from '../components/CommunicationPartners';
import { Link } from 'react-router';
import { ArrowUpRight, Users, Megaphone, CalendarDays, Check, Award, DollarSign, Clock, TrendingUp, Shield, Heart } from 'lucide-react';
import { Photo, Button, CTA, FAQ } from '../components/SiteSections';
import { services } from '../content/services';
const icons = [Users, Megaphone, CalendarDays];
export default function Home() {
    return <>
    <section className="win-home-hero"><Photo name="collaboration" alt="Illustrative team collaborating on a business strategy in a contemporary office" className="win-cover" priority/><div className="win-hero-overlay"/><div className="win-container win-home-content"><p className="win-eyebrow">World Intermedia Network · Kigali, Rwanda</p><h1>Your people.<br /><em>Your strengths.</em></h1><p>Your trusted partner in maximizing your organization’s potential.</p><div className="win-button-row"><Button to="/contact">Contact Us</Button><Button to="/services" secondary>Services</Button></div></div><div className="win-hero-bottom"><div className="win-container"><span>Your people, your strengths!</span><span>HR · Communication · Events</span></div></div></section>
    <section className="win-section win-blue"><div className="win-container"><div className="win-section-head"><div><p className="win-eyebrow">What We Offer</p><h2>Our Services</h2></div></div><div className="win-service-cards">{services.map((s, i) => { const Icon = icons[i]; return <Link to={s.path} key={s.key} className="win-service-card"><div className="win-card-photo"><Photo name={s.image} alt={s.imageAlt}/></div><div className="win-card-body"><div className="win-card-label"><Icon size={22}/><span>0{i + 1}</span></div><h3>{s.label}</h3><p>{s.key === 'hr' ? 'Recruitment, payroll, performance & development' : s.key === 'communication' ? 'C4D campaigns in health, education & governance' : 'Galas, conferences, launches & team building'}</p><span className="win-link-arrow">{s.label}<ArrowUpRight size={20}/></span></div></Link>; })}</div></div></section>
    <CommunicationPartners />
    <section className="win-section win-light"><div className="win-container win-story-grid"><div className="win-story-photo"><Photo name="team" alt="Illustrative creative and HR professionals discussing a plan"/><div className="win-story-badge"><strong>People<br />at the centre.</strong><span>Purpose in the work.</span></div></div><div><p className="win-eyebrow">Meet World Intermedia Network</p><h2>Your People,<br />Your Strengths</h2><p>Since 2011, World Intermedia Network has been dedicated to enhancing people’s capacity and helping organizations get more from their teams.</p><p>We offer tailored HR solutions, event management and Communication for Development (C4D) services.</p><ul className="win-check-list">{['Experienced experts', 'Customized solutions', 'Inclusive growth'].map(x => <li key={x}><Check size={18}/>{x}</li>)}</ul><Button to="/about">About Us</Button></div></div></section>
    <section className="win-section win-navy win-why" aria-labelledby="why-choose-us"><div className="win-container">
      <h2 id="why-choose-us">Why <em>Choose Us</em></h2>
      <ul className="win-why-grid">{([
        [Award, 'Professional Team', 'Experienced experts'],
        [DollarSign, 'Fair Prices', 'Competitive rates'],
        [Clock, '24/7 Support', 'Always available'],
        [TrendingUp, 'Results Driven', 'Measurable impact'],
        [Shield, 'Risk Management', 'Stay compliant'],
        [Heart, 'Women Empowerment', 'Inclusive growth'],
      ] as const).map(([Icon, title, text]) => <li key={title}>
        <span className="win-layout-icon"><Icon size={22} aria-hidden="true"/></span>
        <h3>{title}</h3><p>{text}</p>
      </li>)}</ul>
    </div></section>
    <FAQ items={[{ q: 'What does World Intermedia Network do?', a: 'World Intermedia Network is a Human Capital and communication firm in Kigali, Rwanda. Our services include HR consulting and recruitment, communication strategy and media production, Communication for Development, and corporate event management.' }, { q: 'Can we combine more than one service?', a: 'Yes. A brief can connect several capabilities, such as an employee development event with video production, or a communication campaign with a launch event. We define the scope and responsibilities with you before starting.' }, { q: 'How do we start working with you?', a: 'Contact us with a short description of your organisation, the support you need and your preferred timeline. We will discuss the brief and the information needed to shape an appropriate proposal.' }]}/><CTA title="Ready to Get Started?" text="Get in touch with our team for tailored solutions designed to fit your unique business needs."/>
    </>;
}
