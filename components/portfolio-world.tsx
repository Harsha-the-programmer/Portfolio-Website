'use client'

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import Image from 'next/image'
import {
  AirVent,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BatteryCharging,
  Box,
  BriefcaseBusiness,
  CalendarClock,
  ChevronDown,
  Cloud,
  Command,
  Compass,
  Cpu,
  ExternalLink,
  Fan,
  FlaskConical,
  Globe2,
  GraduationCap,
  LayoutDashboard,
  Leaf,
  Lightbulb,
  Mail,
  Menu,
  MapPin,
  Minus,
  Navigation,
  Package,
  Plus,
  Power,
  Radio,
  Settings,
  Server,
  Settings2,
  ShieldCheck,
  Signal,
  Sparkles,
  ToggleRight,
  Tv,
  Weight,
  X,
} from 'lucide-react'
import { PortalDust, RoleConstellation, SpinningPlanet } from '@/components/scene-3d'
import { SiteEffects } from '@/components/site-effects'

const projects = [
  {
    category: 'E-commerce / 3D Printing',
    name: 'ForgeX',
    description: 'A platform for discovering and pre-ordering custom 3D-printed products.',
    technologies: ['Django', 'PostgreSQL', 'Razorpay'],
    image: '/projects/forgex.png',
    alt: 'Sculptural violet 3D-printed vase displayed in a dark studio',
    url: 'https://forgex.in',
  },
  {
    category: 'Sustainability / Web App',
    name: 'CarbonSense',
    description: 'Track, understand and reduce environmental impact through data.',
    technologies: ['Django', 'Python', 'Data'],
    image: '/projects/carbonsense.png',
    alt: 'Original CarbonSense visual showing Earth, a green leaf, and a CO₂ emissions chart',
  },
  {
    category: 'IoT / Hardware',
    name: 'CradleSync',
    description: 'A connected cradle system combining embedded hardware and a web-based control interface.',
    technologies: ['Django', 'ESP-01', 'IoT'],
    image: '/projects/cradlesync.png',
    alt: 'Original CradleSync visual showing a smart wooden cradle, sensor, and baby monitor interface',
    url: 'https://cradlesync.in',
  },
]

function SignalWave() {
  const pathRef = useRef<SVGPathElement>(null)
  const [reducedMotion, setReducedMotion] = useState(false)
  const animationRef = useRef<number>()

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mediaQuery.matches)
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [])

  useEffect(() => {
    if (reducedMotion || !pathRef.current) return

    const width = 115
    const height = 24
    const centerY = height / 2
    const amplitude = 8
    const frequency = 0.11
    let phase = 0

    function animate() {
      if (!pathRef.current) return
      phase += 0.018
      const points: number[] = []
      const resolution = 2

      for (let x = 0; x <= width; x += resolution) {
        const y = centerY + Math.sin(x * frequency + phase) * amplitude
        points.push(x, y)
      }

      let d = `M${points[0]} ${points[1]}`
      for (let i = 2; i < points.length; i += 2) {
        const xc = (points[i - 2] + points[i]) / 2
        const yc = (points[i - 1] + points[i + 1]) / 2
        d += ` Q${points[i - 2]} ${points[i - 1]} ${xc} ${yc}`
      }
      const lastX = points[points.length - 2]
      const lastY = points[points.length - 1]
      d += ` Q${lastX} ${lastY} ${width} ${centerY}`

      pathRef.current.setAttribute('d', d)
      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
    }
  }, [reducedMotion])

  return (
    <svg
      className="signal-wave"
      viewBox="0 0 115 24"
      aria-hidden="true"
      width="115"
      height="24"
    >
      <path
        ref={pathRef}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        d="M0 12h23c7 0 8-9 16-9s10 18 18 18 10-18 18-18 10 18 18 18 9-9 16-9h6"
      />
    </svg>
  )
}

// Drone SVG as a data URL - Landscape 4:3 detailed multirotor delivery drone
const DRONE_SVG = `data:image/svg+xml;base64,${btoa(`
<svg viewBox="0 0 600 450" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1e253d"/>
      <stop offset="100%" stop-color="#12182a"/>
    </linearGradient>
    <linearGradient id="armGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2a3250"/>
      <stop offset="100%" stop-color="#181e32"/>
    </linearGradient>
    <linearGradient id="cargoGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#252d4a"/>
      <stop offset="100%" stop-color="#151b30"/>
    </linearGradient>
    <linearGradient id="motorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2c3558"/>
      <stop offset="100%" stop-color="#1a2038"/>
    </linearGradient>
    <radialGradient id="glowGrad" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#829bff" stop-opacity="0.18"/>
      <stop offset="50%" stop-color="#956bff" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#0d1221" stop-opacity="0"/>
    </radialGradient>
    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="5" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
    <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="3" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  
  <!-- Background atmospheric depth -->
  <rect width="600" height="450" fill="url(#glowGrad)"/>
  
  <!-- Atmospheric particles -->
  <g opacity="0.12" filter="url(#softGlow)">
    <circle cx="60" cy="80" r="1.5" fill="#829bff"/>
    <circle cx="540" cy="60" r="1" fill="#956bff"/>
    <circle cx="100" cy="380" r="1" fill="#829bff"/>
    <circle cx="500" cy="400" r="1.5" fill="#956bff"/>
    <circle cx="560" cy="220" r="1" fill="#829bff"/>
    <circle cx="40" cy="250" r="1" fill="#956bff"/>
    <circle cx="200" cy="50" r="1" fill="#829bff"/>
    <circle cx="400" cy="350" r="1" fill="#956bff"/>
  </g>
  
  <!-- Subtle flight path / grid lines -->
  <g stroke="rgba(130,155,255,0.06)" stroke-width="0.5" fill="none" stroke-dasharray="6,10">
    <path d="M80,120 Q300,60 520,160"/>
    <path d="M120,320 Q300,380 480,280"/>
    <line x1="0" y1="225" x2="600" y2="225"/>
  </g>
  
  <!-- Drone centered at 300,225 -->
  <g transform="translate(300,225)">
    <!-- Arm structure - 4 arms at 45° angles -->
    <g filter="url(#softGlow)">
      <!-- NW Arm (-45°) -->
      <g transform="rotate(-45)">
        <!-- Arm tube -->
        <line x1="0" y1="0" x2="170" y2="0" stroke="url(#armGrad)" stroke-width="18" stroke-linecap="round"/>
        <!-- Motor housing -->
        <g transform="translate(170,0)">
          <circle cx="0" cy="0" r="20" fill="url(#motorGrad)" stroke="rgba(140,155,255,0.35)" stroke-width="2"/>
          <circle cx="0" cy="0" r="14" fill="rgba(130,155,255,0.12)"/>
          <circle cx="0" cy="0" r="8" fill="rgba(130,155,255,0.2)"/>
          <!-- Propeller blades -->
          <ellipse cx="0" cy="0" rx="95" ry="4" fill="rgba(130,155,255,0.15)"/>
          <ellipse cx="0" cy="0" rx="80" ry="2.5" fill="rgba(130,155,255,0.1)"/>
          <ellipse cx="0" cy="0" rx="60" ry="1.5" fill="rgba(130,155,255,0.08)"/>
          <!-- Prop center hub -->
          <circle cx="0" cy="0" r="5" fill="rgba(140,155,255,0.4)"/>
        </g>
      </g>
      
      <!-- NE Arm (45°) -->
      <g transform="rotate(45)">
        <line x1="0" y1="0" x2="170" y2="0" stroke="url(#armGrad)" stroke-width="18" stroke-linecap="round"/>
        <g transform="translate(170,0)">
          <circle cx="0" cy="0" r="20" fill="url(#motorGrad)" stroke="rgba(140,155,255,0.35)" stroke-width="2"/>
          <circle cx="0" cy="0" r="14" fill="rgba(130,155,255,0.12)"/>
          <circle cx="0" cy="0" r="8" fill="rgba(130,155,255,0.2)"/>
          <ellipse cx="0" cy="0" rx="95" ry="4" fill="rgba(130,155,255,0.15)"/>
          <ellipse cx="0" cy="0" rx="80" ry="2.5" fill="rgba(130,155,255,0.1)"/>
          <ellipse cx="0" cy="0" rx="60" ry="1.5" fill="rgba(130,155,255,0.08)"/>
          <circle cx="0" cy="0" r="5" fill="rgba(140,155,255,0.4)"/>
        </g>
      </g>
      
      <!-- SW Arm (-135°) -->
      <g transform="rotate(-135)">
        <line x1="0" y1="0" x2="170" y2="0" stroke="url(#armGrad)" stroke-width="18" stroke-linecap="round"/>
        <g transform="translate(170,0)">
          <circle cx="0" cy="0" r="20" fill="url(#motorGrad)" stroke="rgba(140,155,255,0.35)" stroke-width="2"/>
          <circle cx="0" cy="0" r="14" fill="rgba(130,155,255,0.12)"/>
          <circle cx="0" cy="0" r="8" fill="rgba(130,155,255,0.2)"/>
          <ellipse cx="0" cy="0" rx="95" ry="4" fill="rgba(130,155,255,0.15)"/>
          <ellipse cx="0" cy="0" rx="80" ry="2.5" fill="rgba(130,155,255,0.1)"/>
          <ellipse cx="0" cy="0" rx="60" ry="1.5" fill="rgba(130,155,255,0.08)"/>
          <circle cx="0" cy="0" r="5" fill="rgba(140,155,255,0.4)"/>
        </g>
      </g>
      
      <!-- SE Arm (135°) -->
      <g transform="rotate(135)">
        <line x1="0" y1="0" x2="170" y2="0" stroke="url(#armGrad)" stroke-width="18" stroke-linecap="round"/>
        <g transform="translate(170,0)">
          <circle cx="0" cy="0" r="20" fill="url(#motorGrad)" stroke="rgba(140,155,255,0.35)" stroke-width="2"/>
          <circle cx="0" cy="0" r="14" fill="rgba(130,155,255,0.12)"/>
          <circle cx="0" cy="0" r="8" fill="rgba(130,155,255,0.2)"/>
          <ellipse cx="0" cy="0" rx="95" ry="4" fill="rgba(130,155,255,0.15)"/>
          <ellipse cx="0" cy="0" rx="80" ry="2.5" fill="rgba(130,155,255,0.1)"/>
          <ellipse cx="0" cy="0" rx="60" ry="1.5" fill="rgba(130,155,255,0.08)"/>
          <circle cx="0" cy="0" r="5" fill="rgba(140,155,255,0.4)"/>
        </g>
      </g>
    </g>
    
    <!-- Central Body -->
    <g filter="url(#glow)">
      <!-- Main body chassis -->
      <rect x="-55" y="-55" width="110" height="110" rx="24" fill="url(#bodyGrad)" stroke="rgba(140,155,255,0.3)" stroke-width="2"/>
      <!-- Center cross detail -->
      <rect x="-22" y="-22" width="44" height="44" rx="10" fill="none" stroke="rgba(140,155,255,0.4)" stroke-width="1.5"/>
      <circle cx="0" cy="0" r="8" fill="rgba(130,155,255,0.25)"/>
      <!-- Flight controller housing -->
      <rect x="-15" y="-15" width="30" height="30" rx="6" fill="rgba(10,14,28,0.9)" stroke="rgba(140,155,255,0.2)" stroke-width="1"/>
      <rect x="-8" y="-8" width="16" height="16" rx="3" fill="rgba(130,155,255,0.15)"/>
      <!-- LED navigation lights -->
      <circle cx="-40" cy="-40" r="4" fill="#829bff" opacity="0.9" filter="url(#softGlow)"/>
      <circle cx="40" cy="-40" r="4" fill="#829bff" opacity="0.9" filter="url(#softGlow)"/>
      <circle cx="-40" cy="40" r="4" fill="#956bff" opacity="0.9" filter="url(#softGlow)"/>
      <circle cx="40" cy="40" r="4" fill="#956bff" opacity="0.9" filter="url(#softGlow)"/>
      <!-- Status LED strip -->
      <rect x="-30" y="48" width="60" height="4" rx="2" fill="rgba(130,155,255,0.2)"/>
      <rect x="-20" y="48" width="40" height="4" rx="2" fill="#829bff" opacity="0.4"/>
    </g>
    
    <!-- Cargo Compartment - suspended below body -->
    <g transform="translate(0,75)" filter="url(#softGlow)">
      <!-- Cargo box main -->
      <rect x="-42" y="0" width="84" height="52" rx="12" fill="url(#cargoGrad)" stroke="rgba(140,155,255,0.25)" stroke-width="1.5"/>
      <!-- Cargo door/seam -->
      <line x1="0" y1="8" x2="0" y2="44" stroke="rgba(140,155,255,0.18)" stroke-width="1.5" stroke-dasharray="4,4"/>
      <!-- Cargo mounting points -->
      <circle cx="-35" cy="6" r="3" fill="rgba(140,155,255,0.3)"/>
      <circle cx="35" cy="6" r="3" fill="rgba(140,155,255,0.3)"/>
      <circle cx="-35" cy="46" r="3" fill="rgba(140,155,255,0.3)"/>
      <circle cx="35" cy="46" r="3" fill="rgba(140,155,255,0.3)"/>
      <!-- Strap detail -->
      <line x1="-30" y1="8" x2="-30" y2="44" stroke="rgba(140,155,255,0.12)" stroke-width="2"/>
      <line x1="30" y1="8" x2="30" y2="44" stroke="rgba(140,155,255,0.12)" stroke-width="2"/>
      <!-- Cargo status indicator -->
      <rect x="-12" y="18" width="24" height="6" rx="3" fill="rgba(130,155,255,0.15)"/>
      <rect x="-8" y="18" width="16" height="6" rx="3" fill="#829bff" opacity="0.35"/>
      <!-- Battery/power connector -->
      <circle cx="0" cy="34" r="4" fill="rgba(140,155,255,0.4)"/>
      <circle cx="0" cy="34" r="2" fill="#829bff" opacity="0.8"/>
    </g>
    
    <!-- Landing gear struts -->
    <g stroke="rgba(140,155,255,0.18)" stroke-width="3" stroke-linecap="round">
      <line x1="-35" y1="127" x2="-35" y2="145"/>
      <line x1="35" y1="127" x2="35" y2="145"/>
      <line x1="-35" y1="145" x2="-50" y2="155"/>
      <line x1="35" y1="145" x2="50" y2="155"/>
    </g>
    <g fill="rgba(140,155,255,0.2)">
      <circle cx="-35" cy="145" r="4"/>
      <circle cx="35" cy="145" r="4"/>
      <ellipse cx="-50" cy="155" rx="6" ry="3"/>
      <ellipse cx="50" cy="155" rx="6" ry="3"/>
    </g>
  </g>
  
  <!-- Ground reflection glow -->
  <ellipse cx="300" cy="400" rx="160" ry="20" fill="rgba(130,155,255,0.03)" filter="url(#glow)"/>
</svg>
`)}`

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
      <div className="spec"><span className="spec-label">Long-term payload ambition</span><div><Weight /><strong>8&ndash;9 KG</strong></div></div>
    </div>
  )
}

const visionTimelineStages = ['Prototype Design', 'RC-Controlled V1', 'Performance Testing', 'Larger Payload Platform', 'Scalable Delivery Model']

function VisionTimeline() {
  return <div className="timeline" aria-label="Development roadmap">{visionTimelineStages.map((stage, index) => <div className={`timeline-step ${index === 0 ? 'is-reached' : ''}`} key={stage}><span className="timeline-node"><i /></span><span className="timeline-label">{stage}</span></div>)}</div>
}

const roadmapStages = [
  { title: 'Concept & System Design', description: 'Defining the drone architecture, delivery requirements, hardware configuration and initial platform design.' },
  { title: 'Manual Prototype Development', description: 'Building the first manually controlled drone and establishing flight stability and basic control.' },
  { title: 'Performance Testing', description: 'Evaluating flight stability, control response, power consumption, endurance and overall platform performance.' },
  { title: 'Autonomous Technology Integration', description: 'Developing intelligent navigation, automated flight capabilities, geofencing, failsafe systems and precision landing.' },
  { title: 'Payload & Performance Scaling', description: 'Improving endurance, optimising the airframe and developing a larger-capacity platform, with a long-term payload ambition of 8&ndash;9 KG.' },
  { title: 'Delivery Operations & Expansion', description: 'Exploring controlled delivery pilots, rooftop landing infrastructure, operational permissions and expansion into suitable service areas.' },
]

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

const tabs = [
  { id: 'vision', number: '01', label: 'The Vision' },
  { id: 'engineering', number: '02', label: 'Engineering' },
  { id: 'roadmap', number: '03', label: 'Roadmap' },
] as const

function AirittDashboard() {
  const [activeTab, setActiveTab] = useState<'vision' | 'engineering' | 'roadmap'>('vision')
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mediaQuery.matches)
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [])

  const overviewMode = activeTab !== 'vision'
  return (
    <section className={`dashboard ${overviewMode ? 'dashboard-overview' : ''}`} id="airitt-details" aria-label="Airitt venture details">
      <img
        className="dashboard-award-ribbon"
        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-gw9NeJpoQuNE1pLsbm7G0a4BOzfPRM.png"
        alt="Winner, Idea of Stork Tank 2026 at Skill Stork International School"
      />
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
  )
}

const synveqMilestones = [
  { title: 'IR Controller Prototype', status: 'Complete', state: 'complete' },
  { title: 'Multi-Brand AC Control', status: 'In development', state: 'current' },
  { title: 'Cloud Dashboard Integration', status: 'In development', state: 'current' },
  { title: 'Smart Scheduling', status: 'Planned', state: 'planned' },
  { title: 'Location-Based Automation', status: 'Planned', state: 'planned' },
  { title: 'Smart Switchboards', status: 'Future', state: 'future' },
  { title: 'AI Automation Ecosystem', status: 'Future', state: 'future' },
]

// x and y are percentages of the hub, shared by the nodes and the SVG links.
const synveqNodes = [
  { icon: AirVent, label: 'Air conditioners', x: 15, y: 17, current: true },
  { icon: LayoutDashboard, label: 'Web dashboard', x: 11, y: 50, current: true },
  { icon: Tv, label: 'Televisions', x: 15, y: 83 },
  { icon: Lightbulb, label: 'Lights', x: 85, y: 17 },
  { icon: Fan, label: 'Fans', x: 89, y: 50 },
  { icon: ToggleRight, label: 'Switchboards', x: 85, y: 83 },
]

const synveqFlow = [
  { icon: LayoutDashboard, title: 'Web Dashboard', detail: 'Next.js' },
  { icon: Server, title: 'Backend', detail: 'FastAPI + Neon database' },
  { icon: Cpu, title: 'ESP32 Controller', detail: 'Custom hardware, Wi-Fi' },
  { icon: AirVent, title: 'Appliance', detail: 'Infrared' },
]

const synveqBrands = ['Daikin', 'Fujitsu / O-General', 'LG', 'Haier', 'Mitsubishi Heavy']
const synveqModes = ['Cool', 'Dry', 'Fan', 'Auto']
const synveqFanSpeeds = ['Low', 'Medium', 'High']

const synveqTabs = [
  { id: 'vision', label: 'Vision', icon: Sparkles },
  { id: 'engineering', label: 'Engineering', icon: Cpu },
  { id: 'roadmap', label: 'Roadmap', icon: Signal },
] as const

const synveqFeatures = [
  { icon: MapPin, title: 'Location-aware pre-cooling', description: 'Switch on an AC when you enter a configurable radius, so the room starts cooling before you arrive.' },
  { icon: CalendarClock, title: 'Intelligent scheduling', description: 'Timers and schedules that switch compatible appliances on or off at specific times.' },
  { icon: Sparkles, title: 'AI-powered routines', description: 'An automation engine that manages user-defined routines, preferences and contextual conditions.' },
  { icon: ToggleRight, title: 'Smart switchboards', description: 'Connected switchboards for remotely controlling compatible lights, fans and other electrical appliances.' },
  { icon: Tv, title: 'Multi-appliance control', description: 'Infrared control beyond ACs, extending to compatible televisions, fans and household electronics.' },
  { icon: LayoutDashboard, title: 'Unified automation dashboard', description: 'One place to manage multiple controllers, appliances, switchboards and automation rules.' },
  { icon: Leaf, title: 'Energy-conscious automation', description: 'Exploring intelligent switching and scheduling to reduce unnecessary appliance operation.' },
]

const synveqProducts = [
  { name: 'Synveq IR', description: 'Infrared appliance controller', status: 'First product · In development', current: true },
  { name: 'Synveq Switch', description: 'Smart switchboards', status: 'Proposed' },
  { name: 'Synveq Hub', description: 'Centralized hardware controller', status: 'Proposed' },
  { name: 'Synveq AI', description: 'Intelligent automation engine', status: 'Proposed' },
  { name: 'Synveq Cloud', description: 'Remote device management platform', status: 'Proposed' },
]

function SynveqVisionPanel() {
  return (
    <>
      <h3 className="synveq-panel-title">Turning conventional appliances into intelligent, <span>connected systems.</span></h3>
      <p className="synveq-panel-intro">Universal infrared control and cloud-connected hardware, with a vision for AI-powered automation. It starts with Synveq IR.</p>
      <div className="synveq-hub">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {synveqNodes.map(({ label, x, y, current }) => <g key={label} className={current ? 'is-current' : ''}>
            <path className="synveq-link" d={`M50 50 L${x} ${y}`} />
            {current && <path className="synveq-pulse" pathLength={100} d={`M50 50 L${x} ${y}`} />}
          </g>)}
        </svg>
        <span className="synveq-ripple" aria-hidden="true" /><span className="synveq-ripple" aria-hidden="true" />
        <div className="synveq-emblem" aria-hidden="true" />
        <ul aria-label="Devices in the Synveq ecosystem">
          {synveqNodes.map(({ icon: Icon, label, x, y, current }) => <li key={label} className={current ? 'is-current' : ''} style={{ left: `${x}%`, top: `${y}%` }}><span><Icon /></span>{label}<em className="sr-only">{current ? ' (in development)' : ' (future)'}</em></li>)}
        </ul>
        <p className="synveq-legend" aria-hidden="true"><span className="is-current">In development</span><span>Future</span></p>
      </div>
      <ul className="synveq-metrics">
        <li><Radio /><div><strong>Multi-brand</strong><span>AC compatibility</span></div></li>
        <li><Cloud /><div><strong>Cloud-connected</strong><span>Remote control</span></div></li>
        <li><Sparkles /><div><strong>AI-ready</strong><span>Future automation</span></div></li>
      </ul>
    </>
  )
}

function SynveqEngineeringPanel() {
  const [brand, setBrand] = useState(synveqBrands[0])
  const [power, setPower] = useState(true)
  const [temperature, setTemperature] = useState(24)
  const [mode, setMode] = useState(synveqModes[0])
  const [fanSpeed, setFanSpeed] = useState(synveqFanSpeeds[1])
  const [swing, setSwing] = useState(false)

  return (
    <>
      <h3 className="synveq-panel-title">One tap, from the cloud <span>to the appliance.</span></h3>
      <ol className="synveq-flow" aria-label="Synveq system architecture">
        {synveqFlow.map(({ icon: Icon, title, detail }) => <li key={title}><span><Icon /></span><strong>{title}</strong><small>{detail}</small></li>)}
      </ol>
      <div className={`synveq-remote ${power ? 'is-on' : ''}`} role="group" aria-label="Synveq IR interface concept">
        <div className="synveq-remote-head"><span>Synveq IR <em>Interface concept</em></span><button type="button" className="synveq-power" aria-pressed={power} aria-label="Power" onClick={() => setPower(!power)}><Power size={17} /></button></div>
        <div className="synveq-chips" role="group" aria-label="AC brand">{synveqBrands.map((item) => <button type="button" key={item} aria-pressed={brand === item} onClick={() => setBrand(item)}>{item}</button>)}</div>
        <fieldset disabled={!power}>
          <div className="synveq-temperature">
            <button type="button" aria-label="Lower temperature" disabled={temperature <= 16} onClick={() => setTemperature(temperature - 1)}><Minus size={17} /></button>
            <output aria-label="Temperature">{power ? `${temperature}°` : 'Off'}</output>
            <button type="button" aria-label="Raise temperature" disabled={temperature >= 30} onClick={() => setTemperature(temperature + 1)}><Plus size={17} /></button>
          </div>
          <div className="synveq-settings">
            <div role="group" aria-label="Mode"><span>Mode</span>{synveqModes.map((item) => <button type="button" key={item} aria-pressed={mode === item} onClick={() => setMode(item)}>{item}</button>)}</div>
            <div role="group" aria-label="Fan speed"><span>Fan</span>{synveqFanSpeeds.map((item) => <button type="button" key={item} aria-pressed={fanSpeed === item} onClick={() => setFanSpeed(item)}>{item}</button>)}</div>
            <div role="group" aria-label="Swing"><span>Swing</span><button type="button" aria-pressed={swing} onClick={() => setSwing(!swing)}>{swing ? 'On' : 'Off'}</button></div>
          </div>
        </fieldset>
      </div>
      <a className="synveq-prototype" href="https://irblaster-private-frontend.vercel.app/dashboard" target="_blank" rel="noopener noreferrer"><span><strong>Open the working prototype</strong><small>The actual Synveq IR platform. Sign-in required.</small></span><ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
      <p className="synveq-note">The panel above is a demo and isn&apos;t connected to a device. The design also covers connectivity and command status, plus a physical button for manual control. Multi-brand support is still in development.</p>
    </>
  )
}

function SynveqRoadmapPanel() {
  return (
    <>
      <h3 className="synveq-panel-title">A stronger signal <span>with every step.</span></h3>
      <p className="synveq-panel-intro">Starting with one infrared controller and growing into a connected automation ecosystem.</p>
      <ol className="synveq-signal" aria-label="Synveq roadmap">
        {synveqMilestones.map((stage, index) => <li className={`is-${stage.state}`} key={stage.title} style={{ '--level': index + 1 } as CSSProperties}>
          <i aria-hidden="true" />
          <div><strong>{stage.title}</strong><small>{stage.status}</small></div>
        </li>)}
      </ol>
    </>
  )
}

function SynveqConsole() {
  const [activeTab, setActiveTab] = useState<(typeof synveqTabs)[number]['id']>('vision')

  return (
    <section className="synveq-console" aria-label="Synveq venture details">
      <div className="synveq-console-frame">
        <div className="synveq-console-body">
          <div className="synveq-rail" role="tablist" aria-label="Synveq details">
            {synveqTabs.map(({ id, label, icon: Icon }) => <button key={id} type="button" role="tab" id={`synveq-tab-${id}`} aria-selected={activeTab === id} aria-controls="synveq-panel" onClick={() => setActiveTab(id)}><Icon />{label}</button>)}
          </div>
          <div className="synveq-panel" role="tabpanel" id="synveq-panel" aria-labelledby={`synveq-tab-${activeTab}`} key={activeTab}>
            {activeTab === 'vision' ? <SynveqVisionPanel /> : activeTab === 'engineering' ? <SynveqEngineeringPanel /> : <SynveqRoadmapPanel />}
          </div>
        </div>
      </div>
    </section>
  )
}

function SynveqModal({ onClose }: { onClose: () => void }) {
  const closeButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
      opener?.focus({ preventScroll: true })
    }
  }, [])

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      // The close button is the dialog's only control, so Tab stays on it.
      if (event.key === 'Tab') {
        event.preventDefault()
        closeButton.current?.focus()
      }
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose])

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) { event.preventDefault(); onClose() } }}>
      <section className="project-modal synveq-modal" role="dialog" aria-modal="true" aria-labelledby="synveq-modal-title">
        <button ref={closeButton} className="modal-close" type="button" onClick={onClose} aria-label="Close Synveq details"><X size={18} /></button>
        <div className="synveq-modal-scroll">
          <div className="synveq-modal-art"><div className="synveq-logo" role="img" aria-label="Synveq — Intelligent Automation" /></div>
          <h2 id="synveq-modal-title">Where Synveq is heading</h2>
          <p>Synveq IR is the starting point. These are the long-term features and products we plan to explore as Synveq grows into a connected automation platform.</p>
          <ul className="synveq-features">
            {synveqFeatures.map(({ icon: Icon, title, description }) => <li key={title}><span><Icon size={17} /></span><div><h3>{title}</h3><p>{description}</p></div></li>)}
          </ul>
          <h3 className="synveq-products-title">Future product ecosystem</h3>
          <ul className="synveq-products">
            {synveqProducts.map((product) => <li className={product.current ? 'is-current' : ''} key={product.name}><strong>{product.name}</strong><span>{product.description}</span><small>{product.status}</small></li>)}
          </ul>
          <p className="synveq-modal-note">Proposed product names and planned features. None are commercially available yet.</p>
        </div>
      </section>
    </div>
  )
}


const journal = [
  { date: 'FIELD NOTES · 06 MIN', title: 'Build the smallest thing that can teach you something', type: 'Process' },
  { date: 'ON THE INTERNET · 04 MIN', title: 'A good interface is a quiet kind of magic', type: 'Design' },
  { date: 'IN PROGRESS · 08 MIN', title: 'Learning in public, one small experiment at a time', type: 'Learning' },
]

const achievements = [
  {
    number: '01',
    category: 'INNOVATION / AI PROJECT',
    title: 'AI-Powered Gesture-Controlled Car',
    description:
      'Won 1st Prize for a working AI-powered model car that responds to hand gestures, combining machine learning and hardware in an innovative, hands-free driving experience.',
    date: 'AMBIQUEST 2024',
    image: '/achievement-car.png',
    alt: 'Gesture-controlled model car with a hand-recognition interface',
    className: 'feature',
    detail:
      'A hands-free driving prototype that translates gestures into movement, bringing machine learning and hardware together in a practical build.',
  },
  {
    number: '02',
    category: 'LEADERSHIP / TECHNOLOGY',
    title: 'MUN Technology Head',
    description:
      'Led the technology side of a Model United Nations event, contributing to its digital platform and event operations.',
    date: 'MODEL UNITED NATIONS · 2024',
    image: '/achievement-mun.png',
    alt: 'Model United Nations conference technology setup',
    className: 'leadership',
    detail:
      'Coordinated the event&apos;s technology needs and supported smooth digital operations throughout the conference.',
  },
  {
    number: '03',
    category: 'ACADEMICS',
    title: 'Academic Progress',
    description: '',
    date: 'CAMBRIDGE INTERNATIONAL',
    image: '/achievement-academics.png',
    alt: 'Physics, Mathematics and Computer Science textbooks stacked together',
    className: 'academics',
    detail:
      'Completed Cambridge IGCSE across eight subjects and now continuing with Cambridge AS &amp; A Levels.',
  },
]

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'The Lab', href: '#lab' },
  { label: 'Milestones', href: '#milestones' },
]

function AchievementSection() {
  return (
    <section className="achievements-section" id="milestones" aria-labelledby="achievements-title">
      <div className="achievements-container">
        <div className="achievements-topline">
          <span>04&nbsp; / &nbsp;ACHIEVEMENTS</span>
          <span className="achievements-topline-right">MILESTONES &amp; RECOGNITION</span>
        </div>

        <header className="achievements-intro">
          <div>
            <p className="achievements-eyebrow">A record of building, leadership and learning.</p>
            <h1 id="achievements-title">The <span>milestones.</span></h1>
          </div>
          <p className="achievements-intro-copy">
            Projects, leadership and academic progress that have shaped my journey.
          </p>
        </header>

        <div className="achievements-cards">
        {achievements.map((achievement) => (
          <details
            className={`achievement-card ${achievement.className}`}
            key={achievement.number}
          >
            <summary className="achievement-summary">
              <div className="achievement-image-frame">
                <Image
                  className="achievement-image"
                  src={achievement.image}
                  alt={achievement.alt}
                  fill
                  sizes={achievement.className === 'feature' ? '(max-width: 760px) 100vw, 42vw' : '(max-width: 760px) 100vw, 20vw'}
                />
              </div>
              <div className="achievement-content">
                <div className="achievement-meta">
                  <span className="achievement-number">{achievement.number}</span>
                  <span className="achievement-category">{achievement.category}</span>
                  <span className="achievement-date">{achievement.date}</span>
                </div>
                <h2>{achievement.title}</h2>
                {achievement.className === 'academics' ? (
                  <>
                    <ul className="achievement-grades">
                      <li>Cambridge IGCSE — 8 subjects</li>
                      <li>2 A* grades, 4 A grades, 1 B, 1 C</li>
                      <li>Excels in: Physics · Mathematics · Computer Science</li>
                    </ul>
                    <p className="achievement-current-study">Now pursuing Cambridge AS &amp; A Levels</p>
                  </>
                ) : (
                  <p className="achievement-description">{achievement.description}</p>
                )}
                <div className="achievement-footer">
                  {achievement.className === 'feature' ? (
                    <a
                      className="achievement-featured-by"
                      href="https://upthewire.com/post/embracing-innovation-school-children-lead-the-way-in-ai-adoption"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Read the Up The Wire feature about AI adoption"
                    >
                      <span className="achievement-external-icon"><ExternalLink aria-hidden="true" /></span>
                      Featured by <strong>Up The Wire</strong>
                    </a>
                  ) : (
                    <span className="achievement-expand-hint">Explore this milestone</span>
                  )}
                  {achievement.className === 'feature' ? (
                    <a
                      className="achievement-read-link"
                      href="https://upthewire.com/post/embracing-innovation-school-children-lead-the-way-in-ai-adoption"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Read the feature on Up The Wire"
                    >
                      Read the feature
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="achievement-read-link">
                      View details
                      <ArrowUpRight aria-hidden="true" />
                    </span>
                  )}
                </div>
              </div>
              <span className="achievement-expand-icon" aria-hidden="true"><ArrowDownRight /></span>
            </summary>
            <div className="achievement-detail">
              <span className="achievement-detail-mark" aria-hidden="true"><Sparkles /></span>
              <div className="achievement-detail-copy">
                <span className="achievement-detail-eyebrow">INSIDE THIS MILESTONE</span>
                <p>{achievement.detail}</p>
              </div>
              <span className="achievement-detail-label">
                {achievement.className === 'feature' ? 'UP THE WIRE' : achievement.className === 'leadership' ? 'MUN TECH' : 'CAMBRIDGE'}
              </span>
            </div>
            </details>
        ))}
      </div>

      <a className="achievements-more-link" href="#achievements-title">
        More milestones ahead <ArrowUpRight aria-hidden="true" />
      </a>
    </div>
    </section>
    )
  }


function ExperienceSection() {
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const card = cardRef.current
    if (!card) return

    const handlePointerMove = (e: React.PointerEvent) => {
      const r = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${e.clientX - r.left}px`)
      card.style.setProperty('--my', `${e.clientY - r.top}px`)
    }

    card.addEventListener('pointermove', handlePointerMove)
    return () => card.removeEventListener('pointermove', handlePointerMove)
  }, [])

  return (
    <section className="experience-section" id="experience" aria-labelledby="exp-title">
      <div className="experience-bg-lines" aria-hidden="true">
        <svg viewBox="0 0 1672 941" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="exp-lg1" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#7c4dff" stopOpacity="0.7" />
              <stop offset="1" stopColor="#7c4dff" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="exp-lg2" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#7c4dff" stopOpacity="0.05" />
              <stop offset="1" stopColor="#7c4dff" stopOpacity="0.5" />
            </linearGradient>
          </defs>
          <path d="M0 272 C 200 230, 380 140, 470 0" fill="none" stroke="url(#exp-lg1)" strokeWidth="1.5" />
          <path d="M1420 470 C 1500 360, 1580 300, 1672 270" fill="none" stroke="url(#exp-lg2)" strokeWidth="1.2" />
          <path d="M1290 941 C 1450 880, 1600 800, 1672 640" fill="none" stroke="url(#exp-lg2)" strokeWidth="1.2" />
          <circle r="4" fill="#6d4ae0"><animateMotion dur="9s" repeatCount="indefinite" keyPoints="0.55;0.8;0.55" keyTimes="0;0.5;1" calcMode="spline" keySplines=".4 0 .6 1;.4 0 .6 1"><mpath href="#exp-lg1" /></animateMotion></circle>
          <circle r="4" fill="#5b3fc4"><animateMotion dur="11s" repeatCount="indefinite" keyPoints="0.2;0.5;0.2" keyTimes="0;0.5;1" calcMode="spline" keySplines=".4 0 .6 1;.4 0 .6 1"><mpath href="#exp-lg2" /></animateMotion></circle>
          <circle r="4" fill="#5b3fc4"><animateMotion dur="10s" repeatCount="indefinite" keyPoints="0.3;0.6;0.3" keyTimes="0;0.5;1" calcMode="spline" keySplines=".4 0 .6 1;.4 0 .6 1"><mpath href="#exp-lg2" /></animateMotion></circle>
        </svg>
      </div>

      <div className="experience-content">
        <div className="experience-badge-row reveal d1">
          <span className="experience-line left" />
          <span className="experience-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="7" width="18" height="13" rx="2.5" />
              <path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7" />
              <path d="M3 12h7" /><path d="M14 12h7" /><rect x="10.5" y="11" width="3" height="2.5" rx=".6" />
            </svg>
            Experience
          </span>
          <span className="experience-line right" />
        </div>

        <h2 id="exp-title" className="experience-title reveal d2">Professional <span className="experience-accent">Experience</span></h2>
        <p className="experience-subtitle reveal d3">My journey in the tech world so far.</p>

        <article ref={cardRef} className="experience-card reveal d4">
          <div className="experience-spotlight" />
          <div className="experience-logo-tile">
            <span className="experience-logo" role="img" aria-label="Inspiredge logo">Inspiredge
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="square" aria-hidden="true"><path d="M5 19 19 5" /><path d="M8 5h11v11" /></svg>
            </span>
          </div>

          <span className="experience-divider" aria-hidden="true" />

          <div className="experience-info">
            <h3>Python Programmer Intern</h3>
            <div className="experience-meta">
              <span>Inspiredge</span>
              <span className="experience-dot" aria-hidden="true" />
              <span className="experience-dur">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                  <rect x="3.5" y="5" width="17" height="15.5" rx="2" /><path d="M3.5 10h17" /><path d="M8 3v4" /><path d="M16 3v4" />
                  <path d="M7.5 13.5h.01M10.5 13.5h.01M13.5 13.5h.01M16.5 13.5h.01M7.5 16.5h.01M10.5 16.5h.01M13.5 16.5h.01" strokeWidth="2" />
                </svg>
                3 Months
              </span>
            </div>
            <p className="experience-desc">Gained hands-on experience in Python development within a professional environment.</p>
          </div>

          <svg className="experience-py" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" role="img" aria-label="Python">
            <path d="M18.5 4h7A6.5 6.5 0 0 1 32 10.5v9a5 5 0 0 1-5 5h-8.5a5.5 5.5 0 0 0-5.5 5.5v4.5H10a6.5 6.5 0 0 1-6.5-6.5v-4.5A6.5 6.5 0 0 1 10 17.5h13V15H13v-4.5A6.5 6.5 0 0 1 18.5 4Z" />
            <path d="M18.5 4h7A6.5 6.5 0 0 1 32 10.5v9a5 5 0 0 1-5 5h-8.5a5.5 5.5 0 0 0-5.5 5.5v4.5H10a6.5 6.5 0 0 1-6.5-6.5v-4.5A6.5 6.5 0 0 1 10 17.5h13V15H13v-4.5A6.5 6.5 0 0 1 18.5 4Z" transform="rotate(180 24 24)" />
            <circle cx="18.5" cy="9.5" r="1.4" fill="currentColor" stroke="none" />
            <circle cx="29.5" cy="38.5" r="1.4" fill="currentColor" stroke="none" />
          </svg>
        </article>
      </div>
    </section>
  )
}

function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className={`projects-section${visible ? ' is-visible' : ''}`}
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="section-index" aria-label="Section 2, selected work, one of three">
        <span>02 / Selected Work</span>
        <span className="index-rule" aria-hidden="true" />
        <span className="index-count">01 — 03</span>
      </div>

      <header className="projects-heading">
        <div>
          <p className="eyebrow">Selected Projects</p>
          <h1 id="projects-title">Things I&apos;ve <span>built.</span></h1>
        </div>
        <p className="heading-note">A few projects I&apos;ve been shaping — from fresh ideas to real-world solutions.</p>
      </header>

      <div className="project-grid">
        {projects.map((project, index) => (
          <article className="project-card" key={project.name} style={{ ['--card-order' as string]: index }}>
            <a
              className="project-art"
              href={project.url || `https://example.com/projects/${project.name.toLowerCase()}`}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${project.name} project`}
            >
              <Image
                src={project.image}
                alt={project.alt}
                fill
                sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                className={`project-image${index > 0 ? ' project-image--source-frame' : ''}`}
                priority={index === 0}
              />
            </a>
            <div className="project-info">
              <p className="project-category">{project.category}</p>
              <div className="project-title-row">
                <h2>{project.name}</h2>
                <a
                  className="project-link"
                  href={project.url || `https://example.com/projects/${project.name.toLowerCase()}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${project.name} project`}
                >
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
              <p className="project-description">{project.description}</p>
              <ul className="technology-list" aria-label={`${project.name} technologies`}>
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <a className="projects-cta" href="#contact">
        <span>Have a project in mind? Let&apos;s build it together</span>
        <ArrowRight aria-hidden="true" />
      </a>
    </section>
  )
}

export default function PortfolioWorld() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeProject, setActiveProject] = useState<string | null>(null)
  const [activeLab, setActiveLab] = useState('Interfaces')
  const [synveqOpen, setSynveqOpen] = useState(false)

  function moveScene(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === 'touch') return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    event.currentTarget.style.setProperty('--pointer-x', `${x * 12}px`)
    event.currentTarget.style.setProperty('--pointer-y', `${y * 10}px`)
  }

  const selectedProject = projects.find((project) => project.title === activeProject)
  const sceneStyle = { '--pointer-x': '0px', '--pointer-y': '0px' } as CSSProperties

  return (
    <main className="portfolio-shell">
      <section className="hero" id="home" onPointerMove={moveScene} style={sceneStyle}>
        <div className="hero-art" aria-hidden="true" />
        <div className="hero-right-art" aria-hidden="true" />
        <div className="hero-stars" aria-hidden="true" />
        <div className="hero-vignette" aria-hidden="true" />
        <PortalDust />
        <header className="site-header">
          <a className="wordmark" href="#home" aria-label="Harsha Kamishetty home">HK</a>
          <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
            {links.map((link, index) => (
              <a className={index === 0 ? 'nav-active' : ''} href={link.href} key={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>
            ))}
            <a href="#contact" className="nav-more" onClick={() => setMenuOpen(false)}>More <ChevronDown size={12} aria-hidden="true" /></a>
          </nav>
          <a className="connect-link" href="#contact"><span className="connect-orb" />Let&apos;s Connect <ArrowRight size={15} /></a>
          <button className="mobile-menu" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </header>

        <div className="hero-content">
          <div className="eyebrow"><Globe2 size={15} /><span>Ideas <i>·</i> Build <i>·</i> Innovate</span></div>
          <h1><span className="name-first">Harsha</span><br /><span className="name-last">Kamishetty</span></h1>
          <p className="hero-tagline"><span className="tagline-typed">Ideas into <span className="tagline-accent">reality.</span></span><b aria-hidden="true" /></p>
          <p className="hero-description">I explore ideas, build technology and turn<br className="desktop-break" /> possibilities into reality.</p>
          <div className="hero-actions">
            <a href="#about" className="primary-cta">Explore My World <span className="cta-arrow"><ArrowRight size={20} /></span></a>
            <a href="#contact" className="collaborate-cta"><span className="collaborate-icon"><ArrowUpRight size={15} /></span>Collaborate</a>
          </div>
        </div>


        <div className="orbit-hud" aria-label="Explore portfolio sections">
          <a href="#projects" className="hud-item"><span className="hud-icon"><Box /></span><span><strong>Projects</strong><small>Builds &amp; Creations</small></span></a>
          <a href="#lab" className="hud-item"><span className="hud-icon"><FlaskConical /></span><span><strong>Ventures</strong><small>Airitt &amp; Beyond</small></span></a>
          <span className="hud-center" aria-hidden="true"><span>✦</span></span>
          <a href="#contact" className="hud-item"><span className="hud-icon"><BriefcaseBusiness /></span><span><strong>Freelance</strong><small>Work With Me</small></span></a>
          <a href="#milestones" className="hud-item"><span className="hud-icon"><GraduationCap /></span><span><strong>Achievements</strong><small>Milestones &amp; Recognition</small></span></a>
        </div>

        <div className="hero-footer"><SignalWave /><span>Turning ideas into impact...</span>
          <div className="social-links" aria-label="Social links">
            <a href="https://github.com/Harsha-the-programmer" target="_blank" rel="noreferrer" aria-label="GitHub"><svg viewBox="0 0 1024 1024" aria-hidden="true"><path fillRule="evenodd" clipRule="evenodd" d="M8 0C3.58 0 0 3.58 0 8C0 11.54 2.29 14.53 5.47 15.59C5.87 15.66 6.02 15.42 6.02 15.21C6.02 15.02 6.01 14.39 6.01 13.72C4 14.09 3.48 13.23 3.32 12.78C3.23 12.55 2.84 11.84 2.5 11.65C2.22 11.5 1.82 11.13 2.49 11.12C3.12 11.11 3.57 11.7 3.72 11.94C4.44 13.15 5.59 12.81 6.05 12.6C6.12 12.08 6.33 11.73 6.56 11.53C4.78 11.33 2.92 10.64 2.92 7.58C2.92 6.71 3.23 5.99 3.74 5.43C3.66 5.23 3.38 4.41 3.82 3.31C3.82 3.31 4.49 3.1 6.02 4.13C6.66 3.95 7.34 3.86 8.02 3.86C8.7 3.86 9.38 3.95 10.02 4.13C11.55 3.09 12.22 3.31 12.22 3.31C12.66 4.41 12.38 5.23 12.3 5.43C12.81 5.99 13.12 6.7 13.12 7.58C13.12 10.65 11.25 11.33 9.47 11.53C9.76 11.78 10.01 12.26 10.01 13.01C10.01 14.08 10 14.94 10 15.21C10 15.42 10.15 15.67 10.55 15.59C13.71 14.53 16 11.53 16 8C16 3.58 12.42 0 8 0Z" transform="scale(64)" fill="currentColor" /></svg></a>
            <a href="https://www.linkedin.com/in/harsha-kamishetty/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><svg viewBox="0 0 256 256" aria-hidden="true"><path fill="currentColor" d="M218.123 218.127h-37.931v-59.403c0-14.165-.253-32.4-19.728-32.4-19.756 0-22.779 15.434-22.779 31.369v60.43h-37.93V95.967h36.413v16.694h.51a39.907 39.907 0 0 1 35.928-19.733c38.445 0 45.533 25.288 45.533 58.186l-.016 67.013ZM56.955 79.27c-12.157.002-22.014-9.852-22.016-22.009-.002-12.157 9.851-22.014 22.008-22.016 12.157-.003 22.014 9.851 22.016 22.008A22.013 22.013 0 0 1 56.955 79.27m18.966 138.858H37.95V95.967h37.97v122.16Z" /></svg></a>
            <a href="https://www.instagram.com/harsha_kamishetty/" target="_blank" rel="noreferrer" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg></a>
            <a href="mailto:kamishettyharsha@gmail.com" aria-label="Email"><Mail size={16} /></a>
          </div>
        </div>
      </section>

      <section className="content-section about-section" id="about">
        <div className="section-orbit orbit-one" aria-hidden="true" /><div className="section-orbit orbit-two" aria-hidden="true" />
        <RoleConstellation />
        <div className="section-kicker"><span>01 / WHO I AM</span><span className="kicker-line" /></div>
        <div className="about-grid">
          <div><p className="section-overline">A curious mind, building in public.</p><h2>Developer.<br /><span>Entrepreneur</span>.<br />Explorer.</h2></div>
          <div className="about-copy"><p>I&apos;m Harsha — a developer, entrepreneur, student, and creator fascinated by what technology can make possible.</p><p>I enjoy taking ideas beyond the drawing board — building software, experimenting with hardware, exploring business opportunities, and turning interesting problems into things people can actually use.</p><p>From web applications and AI-powered projects to exploring the future of drone delivery, I&apos;m constantly learning, building, and figuring out what&apos;s possible.</p><a href="#projects" className="text-link">A little of what I make <ArrowDownRight size={16} /></a></div>
        </div>
        <div className="about-traits"><div><span>01</span><strong>Think beyond<br />limits</strong></div><div><span>02</span><strong>Turn ideas into<br />reality</strong></div><div><span>03</span><strong>Keep moving<br />forward</strong></div><div className="about-coordinate">BUILDING FROM INDIA<br />ALWAYS EXPLORING</div></div>
      </section>

      <ProjectsSection />

      <ExperienceSection />

      <section className="content-section lab-section" id="lab">
        <div className="venture-page" id="airitt">
          <div className="earth-glow" aria-hidden="true" />
          <div className="orbit orbit-one" aria-hidden="true" /><div className="orbit orbit-two" aria-hidden="true" />
          <div className="venture-layout">
            <section className="intro" aria-labelledby="venture-title">
              <div className="topline"><span>03 / VENTURES</span><i /><span>Building what&apos;s next</span></div>
              <div className="intro-copy">
                <p className="eyebrow">An idea taking flight</p>
                <h1 id="venture-title">Delivery<br /><span>beyond roads.</span></h1>
                <p className="intro-paragraph">Meet Airitt — an early-stage drone delivery venture exploring how goods can reach destinations beyond the limitations of conventional roads.</p>
                <p className="intro-paragraph second-paragraph">Combining drone engineering, hardware experimentation and technology, the vision is to make delivery faster, smarter and more accessible to places traditional delivery networks struggle to reach.</p>
                <StatusBadge />
                <a className="discover-link" href="https://www.airitt.in" target="_blank" rel="noopener noreferrer">Discover Airitt <ArrowUpRight size={18} /></a>
              </div>
            </section>
            <AirittDashboard />
          </div>

          <article className="synveq-row" id="synveq" aria-labelledby="synveq-title">
            <div className="synveq-intro">
              <div className="synveq-logo" role="img" aria-label="Synveq — Intelligent Automation" />
              <p className="synveq-label">AI-powered automation</p>
              <h2 id="synveq-title">Intelligence in<br /><span>every environment.</span></h2>
              <p className="intro-paragraph">Meet Synveq — an intelligent automation venture building a connected ecosystem of hardware, cloud software and AI to make conventional appliances and electrical systems smarter.</p>
              <p className="intro-paragraph">Starting with a custom infrared controller, Synveq aims to expand into smart switchboards, centralized device management and intelligent automation that adapts to everyday routines.</p>
              <div className="synveq-actions">
                <button type="button" className="synveq-explore" aria-haspopup="dialog" onClick={() => setSynveqOpen(true)}>Explore Synveq <ArrowUpRight size={18} /></button>
                <StatusBadge />
              </div>
            </div>
            <SynveqConsole />
          </article>
        </div>
      </section>

      <AchievementSection />

      <section className="contact-section" id="contact">
        <div className="contact-ambient" aria-hidden="true"><span className="contact-planet" /><span className="contact-ring" /><SpinningPlanet /></div>
        <div className="section-kicker"><span>05 / OPEN CHANNEL</span><span className="kicker-line" /><span>EARTH, FOR NOW</span></div>
        <div className="contact-content"><p className="section-overline">Have a question, idea, or a strange little project?</p><h2>Let&apos;s make<br />something <span>matter.</span></h2><a className="primary-cta contact-cta" href="mailto:kamishettyharsha@gmail.com">Start a conversation <span className="cta-arrow"><ArrowRight size={20} /></span></a><p className="reply-note"><span className="live-dot" /> Usually somewhere online. Always up for a good idea.</p></div>
        <footer className="site-footer"><a className="wordmark" href="#home" aria-label="Back to top">HK</a><span>BUILT THROUGH CURIOSITY · © 2026 HARSHA KAMISHETTY</span><div className="footer-links"><a href="#home">BACK TO TOP <ArrowUpRight size={12} /></a><a href="mailto:kamishettyharsha@gmail.com">SAY HELLO <Mail size={12} /></a></div></footer>
      </section>

      <SiteEffects />

      {synveqOpen && <SynveqModal onClose={() => setSynveqOpen(false)} />}

      {selectedProject && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveProject(null) }}><section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title"><button className="modal-close" type="button" onClick={() => setActiveProject(null)} aria-label="Close project details"><X size={18} /></button><div className={`project-modal-art ${selectedProject.visual}`}><span className="visual-orb" /><span className="visual-ring" /></div><p className="section-overline">{selectedProject.category} / {selectedProject.number}</p><h2 id="project-modal-title">{selectedProject.title}</h2><p>{selectedProject.description} This project is a frontend concept in progress — a snapshot of the questions and details I&apos;m currently exploring.</p><div className="tag-list">{selectedProject.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><button type="button" className="text-link modal-dismiss" onClick={() => setActiveProject(null)}>Back to the worlds <ArrowRight size={16} /></button></section></div>}
    </main>
  )
}