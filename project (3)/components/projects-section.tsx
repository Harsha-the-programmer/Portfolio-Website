'use client'

import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

const projects = [
  {
    category: 'E-commerce / 3D Printing',
    name: 'ForgeX',
    description: 'A platform for discovering and pre-ordering custom 3D-printed products.',
    technologies: ['Django', 'PostgreSQL', 'Razorpay'],
    image: '/projects/forgex.png',
    alt: 'Sculptural violet 3D-printed vase displayed in a dark studio',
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
  },
]

export function ProjectsSection() {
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
    <main className="projects-page">
      <section
        ref={sectionRef}
        className={`projects-section${visible ? ' is-visible' : ''}`}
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
                href={`https://example.com/projects/${project.name.toLowerCase()}`}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${project.name} project (placeholder link)`}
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
                    href={`https://example.com/projects/${project.name.toLowerCase()}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.name} project (placeholder link)`}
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

        <a className="projects-cta" href="mailto:hello@example.com">
          <span>Have a project in mind? Let&apos;s build it together</span>
          <ArrowRight aria-hidden="true" />
        </a>
      </section>
    </main>
  )
}
