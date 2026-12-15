import { Link } from 'react-router';
import { ArrowUpRight, Users, Megaphone, CalendarDays } from 'lucide-react';
import { services } from '../content/services';
import { Photo, CTA } from '../components/SiteSections';

const serviceIcons = { hr: Users, communication: Megaphone, events: CalendarDays };

const summaries = {
  hr: 'Recruit, develop and support your team.',
  communication: 'Plan campaigns and produce stories for the people you need to reach.',
  events: 'Plan and deliver conferences, launches and corporate gatherings.',
};

export default function Services() {
  return <>
    <section className="win-page-hero win-services-overview-hero">
      <div className="win-container win-hero-grid win-services-hero">
        <div>
          <h1>Our Services</h1>
          <p className="win-lead">Build your team, reach your audience or bring an event to life.</p>
        </div>
        <div className="win-hero-photo">
          <Photo name="team" alt="Illustrative team discussing a shared project" priority/>
        </div>
      </div>
    </section>
    <section className="win-section win-navy">
      <div className="win-container win-service-cards win-services-compact">
        {services.map(s => {
          const Icon = serviceIcons[s.key];
          return <Link className="win-service-card" to={s.path} key={s.key} aria-label={s.label}>
          <div className="win-card-photo"><Photo name={s.image} alt={s.imageAlt}/></div>
          <div className="win-card-body">
            <h2 className="win-service-heading"><span className="win-scan-icon"><Icon size={21} aria-hidden="true"/></span>{s.label}</h2>
            <p>{summaries[s.key]}</p>
            <span className="win-link-arrow">View service <ArrowUpRight size={18} aria-hidden="true"/></span>
          </div>
        </Link>;
        })}
      </div>
    </section>
    <CTA title="Not sure where to start?" text="Tell us what you’re working on."/>
  </>;
}
