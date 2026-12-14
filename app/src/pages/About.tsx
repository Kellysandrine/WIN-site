import { Award, Eye, Handshake, Heart, Lightbulb, Shield, Target, Users } from 'lucide-react';
import { PageHero, Photo, Button, CTA } from '../components/SiteSections';
export default function About() {
    return <><PageHero eyebrow="About World Intermedia Network" title="About WIN" intro="Your people, your strengths. Since 2011." image="team" alt="Illustrative HR and creative team collaborating in Kigali"/>
    <section className="win-section win-light"><div className="win-container win-about-story">
      <div><h2>Our <em>Story</em></h2><p>Since 2011, World Intermedia Network has been dedicated to enhancing people’s capacity and helping organizations get more from their teams. We offer tailored HR solutions, event management and communication services.</p><p>We champion diversity, empower women and specialize in career development for young professionals across Africa.</p></div>
      <div className="win-vision-mission">
        <article><span className="win-layout-icon"><Eye size={21} aria-hidden="true"/></span><h3>Vision</h3><p>To be a leading provider of impactful Human Capital solutions across Africa.</p></article>
        <article className="win-blue"><span className="win-layout-icon"><Target size={21} aria-hidden="true"/></span><h3>Mission</h3><p>To lead on career success and gender equality through innovative work.</p></article>
      </div>
    </div></section>
    <section className="win-section win-navy win-about-values"><div className="win-container">
      <h2>Our <em>Values</em></h2>
      <ul className="win-values-grid">{([[Award, 'Excellence'], [Shield, 'Integrity'], [Lightbulb, 'Innovation'], [Heart, 'Inclusivity'], [Handshake, 'Partnership'], [Users, 'Empowerment']] as const).map(([Icon, title]) => <li key={title}><span className="win-layout-icon"><Icon size={23} aria-hidden="true"/></span><h3>{title}</h3></li>)}</ul>
    </div></section>
    <section className="win-section win-navy"><div className="win-container win-story-grid"><Photo name="hr" alt="Illustrative professional development conversation" className="win-rounded-photo"/><div><p className="win-eyebrow">Your people. Your strengths.</p><h2>Creating room<br />for people to contribute.</h2><p>Our HR work includes professional development, career guidance and support for stronger teams. We recognise the importance of opportunities for women and emerging professionals, and the value of an inclusive working environment.</p><p>That people-centred approach also shapes our communication and event work. We look at who needs to be heard, what needs to be understood and how a shared experience can bring people closer to an objective.</p><Button to="/services">Services</Button></div></div></section><CTA title="Partner With Us"/></>;
}
