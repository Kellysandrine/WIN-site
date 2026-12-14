import { Link } from 'react-router';
import { ArrowRight, ArrowUpRight, Users, Megaphone, CalendarDays } from 'lucide-react';
import { Photo, Button, CTA, FAQ } from '../components/SiteSections';
import { services } from '../content/services';
import { projects } from '../data/projects';

const icons = [Users, Megaphone, CalendarDays];
const serviceCopy = {
  hr: 'Recruit for a key role, improve onboarding or build better day-to-day people processes.',
  communication: 'Plan a campaign, tell a story on film or explain a complex topic in plain language.',
  events: 'Plan a conference, launch or gala, from the programme to production on the day.',
};
const featuredIds = ['rssb-social-security', 'bralirwa-beyond-stage', 'women-leadership'];
const featured = featuredIds.flatMap(id => projects.filter(project => project.id === id));

export default function Home() {
  return <>
    <section className="win-page-hero win-refresh-hero">
      <div className="win-container win-hero-grid">
        <div>
          <p className="win-eyebrow">World Intermedia Network · Kigali, Rwanda</p>
          <h1>Great people.<br />Powerful stories.<br /><em>Lasting connections.</em></h1>
          <p className="win-lead">Hire and support the right people. Tell a story your audience understands. Bring people together at an event worth attending.</p>
          <div className="win-button-row">
            <Button to="/contact">Tell us what you need</Button>
            <Button to="/projects" secondary>See our work</Button>
          </div>
        </div>
        <div className="win-hero-photo"><Photo name="collaboration" alt="Colleagues working together around a table" priority /></div>
      </div>
    </section>

    <section className="win-section win-light win-refresh-services" aria-labelledby="win-home-services">
      <div className="win-container">
        <div className="win-section-head">
          <div><p className="win-eyebrow">What we do</p><h2 id="win-home-services">What are you working on?</h2></div>
          <p>Start with one service, or bring us a brief that spans more than one.</p>
        </div>
        <div className="win-service-cards">
          {services.map((service, i) => {
            const Icon = icons[i];
            return <Link to={service.path} key={service.key} className="win-refresh-service">
              <Icon size={24} aria-hidden="true" />
              <h3>{service.label}</h3>
              <p>{serviceCopy[service.key]}</p>
              <span>Explore this service <ArrowUpRight size={17} aria-hidden="true" /></span>
            </Link>;
          })}
        </div>
      </div>
    </section>

    <section className="win-section win-blue win-refresh-work" aria-labelledby="win-home-work">
      <div className="win-container">
        <div className="win-section-head">
          <div><p className="win-eyebrow">Selected work</p><h2 id="win-home-work">From the brief to the real world.</h2></div>
          <p>A public information campaign, a documentary series and a summit. See what WIN did for each assignment.</p>
        </div>
        <div className="win-project-grid">
          {featured.map(project => <Link to={`/projects/${project.id}`} key={project.id} className="win-project-card">
            <div className="win-card-body">
              <p className="win-project-client">{project.client}</p>
              <h3>{project.title}</h3>
              <p>{project.shortDesc}</p>
              <span className="win-link-arrow">View project <ArrowUpRight size={18} aria-hidden="true" /></span>
            </div>
          </Link>)}
        </div>
        <div className="win-button-row"><Button to="/projects" secondary>View all projects</Button></div>
      </div>
    </section>

    <section className="win-section win-light">
      <div className="win-container win-story-grid">
        <div className="win-story-photo"><Photo name="team" alt="Professionals discussing a plan at a meeting table" /></div>
        <div>
          <p className="win-eyebrow">About WIN</p>
          <h2>One Kigali team. Three ways to help.</h2>
          <p>World Intermedia Network brings HR consulting, communication and event management together. You can work with us on a single vacancy, a campaign or a conference. If your brief needs more than one discipline, we’ll define how they fit together before work starts.</p>
          <p>Start with what you want to achieve and when you need it. We’ll talk through the scope, responsibilities and deliverables with you.</p>
          <Link className="win-text-link" to="/about">Get to know WIN <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>

    <FAQ items={[
      { q: 'Can I hire WIN for just one service?', a: 'Yes. You can bring us a single vacancy, a communication assignment or an event brief. We’ll discuss what you need before agreeing the scope.' },
      { q: 'Can you handle communication and production for the same event?', a: 'Yes. We can discuss a combined brief for event planning, media coverage and the materials you need before or after the event.' },
      { q: 'What should I include in my first enquiry?', a: 'Tell us a little about your organisation, what you need and your preferred timeline. Please keep sensitive employee or personal records out of your initial enquiry.' },
    ]} />
    <CTA title="What do you need help with?" text="Tell us what you’re planning, who it’s for and when you need it." />
  </>;
}
