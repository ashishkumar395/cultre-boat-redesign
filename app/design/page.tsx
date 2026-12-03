import type { Metadata } from 'next';
import Image from 'next/image';
import ContactCta from '@/components/ContactCta';
import { DESIGN_HERO, DESIGN_SECTIONS, LAYOUTS_LINK } from '@/content/design';
import { getGroup, getImage } from '@/content/images';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Design',
  description: 'Brand identity, print, mailers and digital design work by Cultre Boat.',
};

const JUMPS = [
  ...DESIGN_SECTIONS.map(({ id, label }) => ({ id, label })),
  { id: 'layouts', label: 'Layouts' },
  { id: 'mailers', label: 'Mailers' },
  { id: 'brands', label: 'Brands' },
];

export default function DesignPage() {
  return (
    <div className="container">
      <div className={styles.hero}>
        <p className="eyebrow">{DESIGN_HERO.eyebrow}</p>
        <h1 className={styles.title}>{DESIGN_HERO.title}</h1>

        {/* Jump links, so visitors don't have to scroll through everything */}
        <nav aria-label="Sections on this page">
          <ul className={styles.jumps}>
            {JUMPS.map((jump) => (
              <li key={jump.id}>
                <a className={styles.jump} href={`#${jump.id}`}>{jump.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {DESIGN_SECTIONS.map((section, sectionIndex) => (
        <section key={section.id} id={section.id} className={styles.section} aria-labelledby={`${section.id}-title`}>
          <h2 id={`${section.id}-title`} className={styles.heading}>{section.title}</h2>
          <p className={styles.sub}>{section.subtitle}</p>
          <ul className={section.columns === 3 ? styles.three : styles.two}>
            {section.imageIds.map((id) => {
              const image = getImage(id);
              return (
                // Each image's share of the row matches its shape, so heights line up without cropping
                <li key={id} style={{ flex: `${image.width / image.height} 1 0` }}>
                  <Image
                    src={image.src}
                    width={image.width}
                    height={image.height}
                    alt={image.alt}
                    sizes={section.columns === 3 ? '(min-width: 640px) 33vw, 100vw' : '(min-width: 640px) 50vw, 100vw'}
                    loading={sectionIndex === 0 ? 'eager' : 'lazy'}
                    className={styles.photo}
                  />
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      <section id="layouts" className={styles.section} aria-labelledby="layouts-title">
        <p className="eyebrow">Gallery</p>
        <h2 id="layouts-title" className={styles.heading}>Layouts</h2>
        {/* The grid appears once layout images exist; the Instagram link always shows */}
        {getGroup('design/layout-').length > 0 && (
          <ul className={styles.layouts}>
            {getGroup('design/layout-').map((image) => (
              <li key={image.id}>
                <a href={LAYOUTS_LINK} target="_blank" rel="noopener noreferrer">
                  <Image
                    src={image.src}
                    width={image.width}
                    height={image.height}
                    alt={image.alt}
                    sizes="(min-width: 640px) 33vw, 100vw"
                    className={styles.photo}
                  />
                  <span className="visually-hidden"> (opens Instagram in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        )}
        <p className={styles.more}>
          <a className={styles.jump} href={LAYOUTS_LINK} target="_blank" rel="noopener noreferrer">
            View layouts on Instagram
          </a>
        </p>
      </section>

      <section id="mailers" className={styles.section} aria-labelledby="mailers-title">
        <h2 id="mailers-title" className={styles.heading}>Email Mailers</h2>
        <p className={styles.sub}>Scroll sideways. Select a mailer to see it in full.</p>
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

      <section id="brands" className={styles.section} aria-labelledby="brands-title">
        <h2 id="brands-title" className={styles.heading}>Brands</h2>
        <ul className={styles.brandGrid}>
          {getGroup('brands/').map((image) => (
            <li key={image.id}>
              <Image
                src={image.src}
                width={image.width}
                height={image.height}
                alt={image.alt}
                sizes="(min-width: 1024px) 11rem, (min-width: 640px) 25vw, 50vw"
                className={styles.photo}
              />
            </li>
          ))}
        </ul>
      </section>

      <ContactCta />
    </div>
  );
}
