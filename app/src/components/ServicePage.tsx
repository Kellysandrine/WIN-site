import { Link } from 'react-router';
import { ArrowUpRight, BookOpen, Lightbulb, Megaphone, Share2, Video, Users, CalendarDays, UserPlus, ClipboardList, Wallet, MessagesSquare, GraduationCap, ShieldCheck, TrendingUp, Briefcase, Palette, Mic, Sparkles, Laptop, MapPin, ChartNoAxesColumn, FileText } from 'lucide-react';
import { services, getService, type ServiceKey } from '../content/services';
import { CTA, FAQ, PageHero } from './SiteSections';
const serviceIcons = { hr: Users, communication: Megaphone, events: CalendarDays };
const offerIcons = {
    hr: [UserPlus, ClipboardList, Wallet, MessagesSquare, GraduationCap, ShieldCheck, TrendingUp, Briefcase],
    events: [Palette, Mic, Sparkles, Users, Video, Laptop, MapPin, Lightbulb],
};
const conceptIcons = { 'Campaign Management': ClipboardList, 'Impact Evaluation': ChartNoAxesColumn };

export default function ServicePage({ serviceKey }: {
    serviceKey: ServiceKey;
}) {
    const s = getService(serviceKey);
    return <>
    <PageHero eyebrow={s.label + ' · Kigali, Rwanda'} title={s.title} intro={s.intro} image={s.image} alt={s.imageAlt}/>
    <section className="win-section win-light"><div className="win-container win-intro-grid"><div><p className="win-eyebrow">The way we see it</p><h2>{s.heading}</h2></div><div>{s.body.map(p => <p key={p}>{p}</p>)}</div></div></section>
    {serviceKey === 'communication' ? <section className="win-section win-navy win-communication-band" aria-label="Communication services"><div className="win-container win-communication-panel">
      <header><p>{s.heading}</p></header>
      <div className="win-communication-grid">
        <article className="win-communication-card win-concept-card"><span className="win-layout-icon"><Lightbulb size={29} aria-hidden="true"/></span><h3>Concept elaboration and development</h3><p>{s.offers.find(o => o.title === 'Media Strategy')?.text}</p><ul className="win-concept-support">{s.offers.filter(o => ['Campaign Management', 'Impact Evaluation'].includes(o.title)).map(o => { const Icon = conceptIcons[o.title as keyof typeof conceptIcons]; return <li key={o.title}><h4 className="win-scan-heading"><Icon size={17} aria-hidden="true"/>{o.title}</h4><p>{o.text}</p></li>; })}</ul></article>
        <article className="win-communication-card"><h3>Creation and production of dissemination materials</h3><ul className="win-production-list">{([[Share2, 'Content Development'], [Megaphone, 'TV Advertising'], [BookOpen, 'Fiction & Documentaries'], [Video, 'Audio-visual Production'], [FileText, 'Reports & Publications']] as const).map(([Icon, title]) => <li key={title}><Icon size={21} aria-hidden="true"/><div><h4>{title}</h4><p>{s.offers.find(o => o.title === title)?.text}</p></div></li>)}</ul></article>
      </div>
    </div></section> : <section className="win-section win-navy"><div className="win-container"><div className="win-section-head"><div><p className="win-eyebrow">How we can help</p><h2>What We Offer</h2></div></div><div className="win-offer-grid">{s.offers.map((o, i) => { const Icon = offerIcons[serviceKey][i]; return <article className="win-offer" key={o.title}><h3 className="win-offer-heading"><span className="win-scan-icon"><Icon size={21} aria-hidden="true"/></span>{o.title}</h3><p>{o.text}</p></article>; })}</div></div></section>}
    <section className="win-section win-blue"><div className="win-container"><p className="win-eyebrow">A clear path forward</p><h2>How We Work</h2><div className="win-process">{s.process.map((p, i) => <div key={p.title}><span>0{i + 1}</span><h3>{p.title}</h3><p>{p.text}</p></div>)}</div></div></section>
    <FAQ items={s.faqs}/><section className="win-section win-navy"><div className="win-container"><p className="win-eyebrow">Connected capabilities</p><h2>One brief. More possibilities.</h2><div className="win-related-services">{services.filter(x => x.key !== s.key).map(x => { const Icon = serviceIcons[x.key]; return <Link key={x.key} to={x.path}><div><h3 className="win-scan-heading"><Icon size={19} aria-hidden="true"/>{x.label}</h3><p>{x.heading}</p></div><ArrowUpRight aria-hidden="true"/></Link>; })}</div></div></section><CTA title={serviceKey === 'hr' ? 'Transform Your Workforce' : serviceKey === 'events' ? 'Let’s Plan Your Next Event' : 'Let’s Create Impact Together'} text={serviceKey === 'hr' ? 'Let us help you build a stronger, more productive team.' : serviceKey === 'events' ? 'From concept to completion, we create events that leave lasting impressions.' : 'Partner with us for communication solutions that drive real change.'}/>
    </>;
}
