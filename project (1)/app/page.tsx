'use client'

import { useState } from 'react'
import { ArrowUpRight, BatteryCharging, Box, Compass, Leaf, MapPin, Navigation, Radio, Settings2, ShieldCheck, Weight } from 'lucide-react'

type TabKey = 'vision' | 'engineering' | 'roadmap'

const tabs: { id: TabKey; number: string; label: string }[] = [
  { id: 'vision', number: '01', label: 'The Vision' },
  { id: 'engineering', number: '02', label: 'Engineering' },
  { id: 'roadmap', number: '03', label: 'Roadmap' },
]

const visionTimelineStages = ['Prototype Design', 'RC-Controlled V1', 'Performance Testing', 'Larger Payload Platform', 'Scalable Delivery Model']

const roadmapStages = [
  { title: 'Concept & System Design', description: 'Defining the drone architecture, delivery requirements, hardware configuration and initial platform design.' },
  { title: 'Manual Prototype Development', description: 'Building the first manually controlled drone and establishing flight stability and basic control.' },
  { title: 'Performance Testing', description: 'Evaluating flight stability, control response, power consumption, endurance and overall platform performance.' },
  { title: 'Autonomous Technology Integration', description: 'Developing intelligent navigation, automated flight capabilities, geofencing, failsafe systems and precision landing.' },
  { title: 'Payload & Performance Scaling', description: 'Improving endurance, optimising the airframe and developing a larger-capacity platform, with a long-term payload ambition of 8–9 KG.' },
  { title: 'Delivery Operations & Expansion', description: 'Exploring controlled delivery pilots, rooftop landing infrastructure, operational permissions and expansion into suitable service areas.' },
]

function StatusBadge() {
  return <span className="status-badge"><span className="status-light" />In Development</span>
}

function OriginalDrone() {
  return <div className="original-drone-crop" role="img" aria-label="Original Airitt delivery drone carrying its branded cargo box" />
}

function VisionPanel() {
  return (
    <>
      <div className="concept-stage">
        <div className="drone-visual"><OriginalDrone /><div className="visual-halo" aria-hidden="true" /></div>
        <div className="concept-copy">
          <h2>Exploring a new approach to last-mile delivery using <span>drones.</span></h2>
          <div className="feature-list">
            <p><span><Navigation size={17} /></span>Last-mile drone delivery</p>
            <p><span><Compass size={17} /></span>Rooftop-based delivery concept</p>
            <p><span><Leaf size={17} /></span>Initial focus on green-zone areas</p>
          </div>
        </div>
      </div>
      <Specs />
      <VisionTimeline />
    </>
  )
}

function EngineeringPanel() {
  return (
    <div className="overview-panel engineering-overview">
      <div className="overview-heading">
        <h2>Designed to take delivery beyond roads.</h2>
        <p>Airitt&apos;s engineering direction starts with a manually controlled prototype, focusing on flight-controller stabilization, hardware integration and a practical rooftop landing concept.</p>
      </div>
      <div className="engineering-cards">
        <article className="engineering-card">
          <div className="engineering-card-title"><span><Settings2 /></span><h3>Flight Systems</h3></div>
          <ul><li>Multirotor drone architecture.</li><li>Flight stability and control systems.</li><li>Reliable flight performance.</li></ul>
          <p className="engineering-note">V1 is planned as manually controlled; autonomy is a future development stage.</p>
        </article>
        <article className="engineering-card">
          <div className="engineering-card-title"><span><Box /></span><h3>Autonomous Technology</h3></div>
          <ul><li>Intelligent navigation and positioning.</li><li>Automated flight planning.</li><li>Obstacle awareness and precision landing.</li></ul>
        </article>
        <article className="engineering-card">
          <div className="engineering-card-title"><span><BatteryCharging /></span><h3>Power &amp; Performance</h3></div>
          <ul><li>Efficient propulsion and power management.</li><li>Battery optimisation and flight endurance.</li><li>Lightweight structural design.</li></ul>
        </article>
        <article className="engineering-card">
          <div className="engineering-card-title"><span><Navigation /></span><h3>Delivery Infrastructure</h3></div>
          <ul><li>Rooftop-based delivery approach.</li><li>Landing-location selection as part of the proposed delivery workflow.</li><li>Delivery workflows for suitable operating zones.</li></ul>
        </article>
      </div>
    </div>
  )
}

function Specs() {
  return (
    <div className="specs-row" aria-label="Airitt development targets">
      <div className="spec"><span className="spec-label">Initial payload target</span><div><Box /><strong>1 KG</strong></div></div>
      <div className="spec"><span className="spec-label">Initial range target</span><div><MapPin /><strong>5 KM</strong></div></div>
      <div className="spec"><span className="spec-label">Long-term payload ambition</span><div><Weight /><strong>8–9 KG</strong></div></div>
    </div>
  )
}

function VisionTimeline() {
  return <div className="timeline" aria-label="Development roadmap">{visionTimelineStages.map((stage, index) => <div className={`timeline-step ${index === 0 ? 'is-reached' : ''}`} key={stage}><span className="timeline-node"><i /></span><span className="timeline-label">{stage}</span></div>)}</div>
}

function RoadmapPanel() {
  return (
    <div className="overview-panel roadmap-overview">
      <div className="overview-heading">
        <h2>From prototype to possibility.</h2>
        <p>A phased journey towards intelligent, reliable and scalable drone delivery, starting with the fundamentals and progressing towards real-world applications.</p>
      </div>
      <ol className="roadmap-list">
        {roadmapStages.map((stage, index) => <li className={`roadmap-item roadmap-item-${index + 1}`} key={stage.title}>
          <div className="roadmap-marker"><span>{String(index + 1).padStart(2, '0')}</span><i /></div>
          <div className="roadmap-detail"><h3>{stage.title}</h3><p>{stage.description}</p></div>
        </li>)}
      </ol>
    </div>
  )
}

export default function Page() {
  const [activeTab, setActiveTab] = useState<TabKey>('vision')
  const overviewMode = activeTab !== 'vision'
  return (
    <main className="venture-page" id="airitt">
      <div className="earth-glow" aria-hidden="true" />
      <div className="orbit orbit-one" aria-hidden="true" /><div className="orbit orbit-two" aria-hidden="true" />
      <div className="venture-layout">
        <section className="intro" aria-labelledby="venture-title">
          <div className="topline"><span>03 / Ventures</span><i /><span>Building what&apos;s next</span></div>
          <div className="intro-copy">
            <p className="eyebrow">An idea taking flight</p>
            <h1 id="venture-title">Delivery<br /><span>beyond roads.</span></h1>
            <p className="intro-paragraph">Meet Airitt — an early-stage drone delivery venture exploring how goods can reach destinations beyond the limitations of conventional roads.</p>
            <p className="intro-paragraph second-paragraph">Combining drone engineering, hardware experimentation and technology, the vision is to make delivery faster, smarter and more accessible to places traditional delivery networks struggle to reach.</p>
            <StatusBadge />
            <a className="discover-link" href="https://www.airitt.in">Discover Airitt <ArrowUpRight size={18} /></a>
          </div>
        </section>
        <section className={`dashboard ${overviewMode ? 'dashboard-overview' : ''}`} id="airitt-details" aria-label="Airitt venture details">
          <div className={`dashboard-topbar ${overviewMode ? 'overview-topbar' : ''}`}>
            {overviewMode && <span className="dashboard-kicker">Airitt / Venture Overview</span>}
            <div className="tab-list" role="tablist" aria-label="Airitt details">
              {tabs.map((tab, index) => <button key={tab.id} type="button" role="tab" id={`tab-${tab.id}`} aria-selected={activeTab === tab.id} aria-controls="venture-panel" className={`dashboard-tab ${activeTab === tab.id ? 'active' : ''}`} onClick={() => setActiveTab(tab.id)}><span className="tab-number">{index === 0 && <i />}{tab.number}</span>{tab.label}</button>)}
            </div>
            <StatusBadge />
          </div>
          <div className="dashboard-content" role="tabpanel" id="venture-panel" aria-labelledby={`tab-${activeTab}`} key={activeTab}>
            {activeTab === 'vision' ? <VisionPanel /> : activeTab === 'engineering' ? <EngineeringPanel /> : <RoadmapPanel />}
          </div>
        </section>
      </div>
    </main>
  )
}
