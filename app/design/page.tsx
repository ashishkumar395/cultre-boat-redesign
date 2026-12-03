import type { Metadata } from 'next';
import Image from 'next/image';
import {
  DESIGN_HERO,
  DESIGN_SECTIONS,
  IDENTITY_IDS,
  VISUAL_IDS,
} from '@/content/design';
import { getGroup, getImage } from '@/content/images';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Design',
  description: 'Brand identity, print and email design work by Cultre Boat.',
};

export default function DesignPage() {
  const { identity, visual, print, mailers, brands } = DESIGN_SECTIONS;

  return (
    <div className="container">
      <div className={styles.hero}>
        <p className="eyebrow">{DESIGN_HERO.eyebrow}</p>
        <h1 className={styles.title}>{DESIGN_HERO.title}</h1>
        <p className={styles.subtitle}>{DESIGN_HERO.subtitle}</p>

        {/* Jump links, so visitors don't have to scroll through everything */}
        <nav aria-label="Sections on this page">
          <ul className={styles.jumps}>
            {Object.values(DESIGN_SECTIONS).map((section) => (
              <li key={section.id}>
                <a className={styles.jump} href={`#${section.id}`}>
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <section id={identity.id} className={styles.section} aria-labelledby={`${identity.id}-title`}>
        <h2 id={`${identity.id}-title`} className={styles.heading}>{identity.title}</h2>
        <ul className={styles.identityGrid}>
          {IDENTITY_IDS.map((id, index) => {
            const image = getImage(id);
            return (
              <li key={id}>
                <figure className={styles.figure}>
                  <Image
                    src={image.src}
                    width={image.width}
                    height={image.height}
                    alt={image.alt}
                    sizes="(min-width: 640px) 50vw, 100vw"
                    loading={index < 2 ? 'eager' : 'lazy'}
                    className={styles.landscape}
                  />
                  <figcaption className={styles.caption}>{image.alt}</figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </section>

      <section id={visual.id} className={styles.section} aria-labelledby={`${visual.id}-title`}>
        <h2 id={`${visual.id}-title`} className={styles.heading}>{visual.title}</h2>
        <ul className={styles.visualGrid}>
          {VISUAL_IDS.map((id) => {
            const image = getImage(id);
            return (
              <li key={id}>
                <Image
                  src={image.src}
                  width={image.width}
                  height={image.height}
                  alt={image.alt}
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className={styles.portrait}
                />
              </li>
            );
          })}
        </ul>
      </section>

      <section id={print.id} className={styles.section} aria-labelledby={`${print.id}-title`}>
        <h2 id={`${print.id}-title`} className={styles.heading}>{print.title}</h2>
        <ul className={styles.printGrid}>
          {getGroup('design/print-').map((image) => (
            <li key={image.id}>
              <Image
                src={image.src}
                width={image.width}
                height={image.height}
                alt={image.alt}
                sizes="(min-width: 768px) 28rem, 50vw"
                className={styles.full}
              />
            </li>
          ))}
        </ul>
      </section>

      <section id={mailers.id} className={styles.section} aria-labelledby={`${mailers.id}-title`}>
        <h2 id={`${mailers.id}-title`} className={styles.heading}>{mailers.title}</h2>
        <p className={styles.hint}>Swipe or scroll sideways. Select a mailer to see it in full.</p>
        {/* Mailers are very tall, so show the top of each and link to the full image */}
        <ul className={styles.mailerRow}>
          {getGroup('design/mailer-').map((image) => (
            <li key={image.id} className={styles.mailerItem}>
              <a href={image.src} target="_blank" rel="noopener noreferrer">
                <Image
                  src={image.src}
                  width={image.width}
                  height={image.height}
                  alt={image.alt}
                  sizes="(min-width: 768px) 18rem, 70vw"
                  className={styles.mailer}
                />
                <span className="visually-hidden"> (opens full size in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id={brands.id} className={styles.section} aria-labelledby={`${brands.id}-title`}>
        <h2 id={`${brands.id}-title`} className={styles.heading}>{brands.title}</h2>
        <ul className={styles.brandGrid}>
          {getGroup('brands/').map((image) => (
            <li key={image.id}>
              <Image
                src={image.src}
                width={image.width}
                height={image.height}
                alt={image.alt}
                sizes="(min-width: 1024px) 11rem, (min-width: 640px) 25vw, 50vw"
                className={styles.full}
              />
            </li>
          ))}
        </ul>
      </section>

      <div className={styles.cta}>
        <p className={styles.ctaText}>Like what you see?</p>
        <a
          className={styles.button}
          href="https://www.instagram.com/cultreboat/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Follow Cultre Boat on Instagram
        </a>
      </div>
    </div>
  );
}
