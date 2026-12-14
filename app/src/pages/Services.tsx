import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { services } from '../content/services';
import { PageHero, Photo, CTA } from '../components/SiteSections';

const summaries = {
  hr: 'Recruit, develop and support your team.',
  communication: 'Plan campaigns and produce stories for the people you need to reach.',
  events: 'Plan and deliver conferences, launches and corporate gatherings.',
};

export default function Services() {
  return <>
    <PageHero title="Our Services" intro="Build your team, reach your audience or bring an event to life." image="team" alt="Illustrative team discussing a shared project" action="none"/>
    <section className="win-section win-navy">
      <div className="win-container win-service-cards win-services-compact">
        {services.map(s => <Link className="win-service-card" to={s.path} key={s.key} aria-label={s.label}>
          <div className="win-card-photo"><Photo name={s.image} alt={s.imageAlt}/></div>
          <div className="win-card-body">
            <h2>{s.label}</h2>
            <p>{summaries[s.key]}</p>
            <span className="win-link-arrow">View service <ArrowUpRight size={18} aria-hidden="true"/></span>
          </div>
        </Link>)}
      </div>
    </section>
    <CTA title="Not sure where to start?" text="Tell us what you’re working on."/>
  </>;
}
