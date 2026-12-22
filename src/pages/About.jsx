import './About.css'
import iconFactory from '/icon-factory.png'
import iconGlobe from '/icon-globe.png'
import iconShield from '/icon-shield.png'
import iconGear from '/icon-gear.png'

const PILLARS = [
  {
    title: 'Power Equipment',
    desc: 'Transformers, breakers, and substation equipment to IEEE, ANSI, and IEC standards, sourced from one of the world\'s most experienced high-voltage manufacturers.',
    icon: iconFactory,
  },
  {
    title: 'Global Manufacturing Access',
    desc: 'Bridging qualified manufacturers with execution-focused local support. We bring world-class production capability to North American project timelines.',
    icon: iconGlobe,
  },
  {
    title: 'Risk-Aware Delivery',
    desc: 'Reducing technical, manufacturing, schedule, and quality risks at every stage, from specification through commissioning and beyond.',
    icon: iconShield,
  },
  {
    title: 'Project Services',
    desc: 'Engineering, quality oversight, factory acceptance testing, commissioning, and long-term maintenance support for every product we supply.',
    icon: iconGear,
  },
]

const PORTFOLIO = [
  { label: 'Medium Voltage Switchgear', text: 'Metal-clad and metal-enclosed switchgear from 4.16 kV to 38 kV.' },
  { label: 'Low Voltage Power Distribution', text: 'Metal-enclosed switchgear, switchboards, panelboards, and industrial control panels.' },
  { label: 'Prefabricated Modular Power Distribution Centers', text: 'Factory-integrated electrical houses (e-Houses), modular substations, and integrated power distribution systems.' },
  { label: 'Pad-Mounted Power Transformers', text: 'Voltage ratings up to 40.5 kV and power ratings up to 7,500 kVA.' },
  { label: 'Solid-State Transformers (SST)', text: 'Next-generation power conversion and intelligent power distribution technologies.' },
  { label: 'Gas-Insulated Switchgear (GIS)', text: 'Compact, high-reliability gas-insulated switchgear solutions with voltage ratings up to 800 kV.' },
  { label: 'High Voltage Substation Equipment', text: 'Power transformers, dead tank and live tank circuit breakers, instrument transformers, surge arresters, and disconnect switches.' },
  { label: 'Advanced Energy & Grid Solutions', text: 'Vanadium flow batteries and synchronous condensers.' },
]

export default function About() {
  return (
    <div>
      <section className="about-hero">
        <div className="container about-hero-content">
          <h1 className="about-hero-title">About Forlantis Power Solutions</h1>
          <p>Critical power infrastructure solutions for utilities, EPC contractors, data centers, renewables, and industrial facilities.</p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="about-section">
        <div className="container about-body">
          <div className="about-text">
            <span className="section-eyebrow">Who We Are</span>
            <h2 className="about-section-title">Integrated Power Solutions for Critical Electrical Infrastructure</h2>
            <p>
              Forlantis Power Solutions is a provider of engineered electrical equipment and integrated power
              distribution solutions, specializing in medium- and low-voltage switchgear, prefabricated modular
              power distribution centers, advanced transformer technologies, Gas-Insulated Switchgear (GIS),
              and high-voltage substation equipment.
            </p>
            <p>
              Serving utilities, EPC contractors, data centers, renewable energy projects, industrial facilities,
              and mission-critical infrastructure, we deliver reliable, scalable, and cost-effective power
              solutions across the entire electrical power delivery chain.
            </p>
            <p>Our comprehensive product portfolio includes:</p>
            <ul className="about-portfolio">
              {PORTFOLIO.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}:</strong> {item.text}
                </li>
              ))}
            </ul>
            <p>
              By combining qualified global manufacturing capabilities with local engineering expertise, project
              management, quality assurance, and technical support, we help customers minimize technical,
              manufacturing, quality, and delivery risks throughout the entire project lifecycle, from initial
              specification and engineering through manufacturing, factory acceptance testing, delivery, and
              final commissioning.
            </p>
            <p>
              Our equipment is designed and manufactured in accordance with applicable UL, IEEE, ANSI, NEMA, CSA,
              DOE, and IEC standards and requirements, with a focus on safety, reliability, and long-term
              operational performance.
            </p>
            <div className="about-tagline">
              <h3 className="about-tagline-title">We Don't Just Supply Equipment. We Manage the Full Delivery.</h3>
              <p>
                From Low Voltage Distribution to Ultra-High Voltage Transmission, Your Integrated Power
                Infrastructure Partner.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="about-pillars-section">
        <div className="container">
          <span className="section-eyebrow">How We Operate</span>
          <h2 className="about-section-title">Four Ways We Deliver Value</h2>
          <div className="about-pillars">
            {PILLARS.map((p) => (
              <div key={p.title} className="about-pillar">
                <img src={p.icon} alt="" className="pillar-icon" />
                <h3 className="pillar-title">{p.title}</h3>
                <p className="pillar-desc">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
