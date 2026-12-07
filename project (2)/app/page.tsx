import Image from 'next/image'
import { ArrowDownRight, ArrowUpRight, ExternalLink, Sparkles } from 'lucide-react'
import styles from './achievement-section.module.css'

const achievements = [
  {
    number: '01',
    category: 'INNOVATION / AI PROJECT',
    title: 'AI-Powered Gesture-Controlled Car',
    description:
      'Built a working model car that responds to hand movements, exploring gesture recognition and machine learning.',
    date: 'AMBIQUEST 2024',
    image: '/achievement-car.png',
    alt: 'Gesture-controlled model car with a hand-recognition interface, from the supplied reference image',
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
    alt: 'Model United Nations conference technology setup, cropped from the supplied reference image',
    className: 'leadership',
    detail:
      'Coordinated the event’s technology needs and supported smooth digital operations throughout the conference.',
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
      'Completed Cambridge IGCSE across eight subjects and now continuing with Cambridge AS & A Levels.',
  },
]

export default function Page() {
  return (
    <main className={`${styles.page} font-sans`}>
      <section className={styles.achievements} aria-labelledby="achievements-title">
        <div className={styles.topline}>
          <span>04&nbsp; / &nbsp;ACHIEVEMENTS</span>
          <span className={styles.toplineRight}>MILESTONES &amp; RECOGNITION</span>
        </div>

        <header className={styles.intro}>
          <div>
            <p className={styles.eyebrow}>A record of building, leadership and learning.</p>
            <h1 id="achievements-title">The <span>milestones.</span></h1>
          </div>
          <p className={styles.introCopy}>
            Projects, leadership and academic progress that have shaped my journey.
          </p>
        </header>

        <div className={styles.cards}>
          {achievements.map((achievement) => (
            <details
              className={`${styles.card} ${styles[achievement.className]}`}
              key={achievement.number}
            >
              <summary className={styles.cardSummary}>
                <div className={styles.imageFrame}>
                  <Image
                    className={styles.image}
                    src={achievement.image}
                    alt={achievement.alt}
                    fill
                    sizes={achievement.className === 'feature' ? '(max-width: 760px) 100vw, 42vw' : '(max-width: 760px) 100vw, 20vw'}
                  />
                </div>
                <div className={styles.cardContent}>
                  <div className={styles.cardMeta}>
                    <span className={styles.number}>{achievement.number}</span>
                    <span className={styles.category}>{achievement.category}</span>
                    <span className={styles.date}>{achievement.date}</span>
                  </div>
                  <h2>{achievement.title}</h2>
                  {achievement.className === 'academics' ? (
                    <>
                      <ul className={styles.grades}>
                        <li>Cambridge IGCSE — 8 subjects</li>
                        <li>2 A* grades, 4 A grades, 1 B, 1 C</li>
                        <li>Excels in: Physics · Mathematics · Computer Science</li>
                      </ul>
                      <p className={styles.currentStudy}>Now pursuing Cambridge AS &amp; A Levels</p>
                    </>
                  ) : (
                    <p className={styles.description}>{achievement.description}</p>
                  )}
                  <div className={styles.cardFooter}>
                    {achievement.className === 'feature' ? (
                      <a
                        className={styles.featuredBy}
                        href="https://upthewire.com/post/embracing-innovation-school-children-lead-the-way-in-ai-adoption"
                        aria-label="Read the Up The Wire feature about AI adoption"
                      >
                        <span className={styles.externalIcon}><ExternalLink aria-hidden="true" /></span>
                        Featured by <strong>Up The Wire</strong>
                      </a>
                    ) : (
                      <span className={styles.expandHint}>Explore this milestone</span>
                    )}
                    {achievement.className === 'feature' ? (
                      <a
                        className={styles.readLink}
                        href="https://upthewire.com/post/embracing-innovation-school-children-lead-the-way-in-ai-adoption"
                        aria-label="Read the feature on Up The Wire"
                      >
                        Read the feature
                        <ArrowUpRight aria-hidden="true" />
                      </a>
                    ) : (
                      <span className={styles.readLink}>
                        View details
                        <ArrowUpRight aria-hidden="true" />
                      </span>
                    )}
                  </div>
                </div>
                <span className={styles.expandIcon} aria-hidden="true"><ArrowDownRight /></span>
              </summary>
              <div className={styles.detailPanel}>
                <span className={styles.detailMark} aria-hidden="true"><Sparkles /></span>
                <div className={styles.detailCopy}>
                  <span className={styles.detailEyebrow}>INSIDE THIS MILESTONE</span>
                  <p>{achievement.detail}</p>
                </div>
                <span className={styles.detailLabel}>
                  {achievement.className === 'feature' ? 'UP THE WIRE' : achievement.className === 'leadership' ? 'MUN TECH' : 'CAMBRIDGE'}
                </span>
              </div>
            </details>
          ))}
        </div>

        <a className={styles.moreLink} href="#achievements-title">
          More milestones ahead <ArrowUpRight aria-hidden="true" />
        </a>
      </section>
    </main>
  )
}
