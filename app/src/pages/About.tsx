import { Eye, Target, Award, ShieldCheck, Users, Lightbulb, Handshake, TrendingUp } from 'lucide-react';
import { PageHero, CTA } from '../components/SiteSections';
const valueIcons = [Award, ShieldCheck, Users, Lightbulb, Handshake, TrendingUp];

export default function About() {
    return <><PageHero eyebrow="About World Intermedia Network" title="About WIN" intro="Your people, your strengths. Since 2011." image="team" alt="Illustrative HR and creative team collaborating in Kigali"/>
    <section className="win-section win-light"><div className="win-container win-about-story">
      <div><h2>Our <em>Story</em></h2><p>Since 2011, World Intermedia Network has been dedicated to enhancing people’s capacity and helping organizations get more from their teams. We offer tailored HR solutions, event management and communication services.</p><p>We champion diversity, empower women and specialize in career development for young professionals across Africa.</p></div>
      <div className="win-vision-mission">
        <article><span className="win-layout-icon"><Eye size={21} aria-hidden="true"/></span><h3>Vision</h3><p>To be a leading provider of impactful Human Capital solutions across Africa.</p></article>
        <article className="win-blue"><span className="win-layout-icon"><Target size={21} aria-hidden="true"/></span><h3>Mission</h3><p>To lead on career success and gender equality through innovative work.</p></article>
      </div>
    </div></section>
    <section className="win-section win-blue"><div className="win-container"><p className="win-eyebrow">What guides us</p><h2>Our Values</h2><div className="win-offer-grid">{[['Excellence', 'We take time to understand your objectives, working environment and audience before recommending an approach.'], ['Integrity', 'A defined scope, shared responsibilities and agreed deliverables provide the foundation for a productive working relationship.'], ['Inclusivity', 'We value inclusive participation and communication that considers the people it is intended to serve.'], ['Innovation', 'Strategic thinking matters most when it becomes useful action, whether that is a people process, a piece of content or an event.'], ['Partnership', 'We bring our expertise to the table while making room for your knowledge of your organisation and its priorities.'], ['Empowerment', 'Feedback and reflection help us refine the work and identify the next steps that will be useful to you.']].map(([title, text], i) => { const Icon = valueIcons[i]; return <article className="win-offer" key={title}><h3 className="win-value-heading"><span className="win-scan-icon win-scan-icon-on-blue"><Icon size={21} aria-hidden="true"/></span>{title}</h3><p>{text}</p></article>; })}</div></div></section>
    <CTA title="Partner With Us"/></>;
}
