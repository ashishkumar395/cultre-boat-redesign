import type { Metadata } from 'next';
import Image from 'next/image';
import ContactCta from '@/components/ContactCta';
import { getGroup, getImage, type SiteImage } from '@/content/images';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'PR',
  description: 'Celebrity sourcing, media coverage, influencer and stylist collaborations by Cultre Boat.',
};

const JUMPS = [
  { id: 'celebrity', label: 'Celebrity Sourcing' },
  { id: 'coverage', label: 'Coverage' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'press', label: 'PR Approach' },
  { id: 'influencers', label: 'Influencers' },
  { id: 'stylists', label: 'Stylists' },
];

// One grid used by every gallery on this page.
function Gallery({ images, className, sizes }: { images: SiteImage[]; className: string; sizes: string }) {
  return (
    <ul className={className}>
      {images.map((image) => (
        // flex only applies in rows laid out with flexbox (.matched); grids ignore it
        <li key={image.id} style={{ flex: `${image.width / image.height} 1 0` }}>
          <Image
            src={image.src}
            width={image.width}
            height={image.height}
            alt={image.alt}
            sizes={sizes}
            className={styles.photo}
          />
        </li>
      ))}
    </ul>
  );
}

export default function PrPage() {
  const celebrities = ['pr/celebrity-vamika', 'pr/celebrity-janvi'].map(getImage);

  return (
    <div className="container">
      <div className={styles.hero}>
        <p className="eyebrow">Decoding Impact</p>
        <h1 className={styles.title}>PR</h1>
        <p className={styles.lead}>Editorial Calendar · Collaborations</p>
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

      <ul className={styles.heroImages}>
        {['pr/hero', 'pr/press-screenshot', 'pr/press-secondary'].map((id) => {
          const image = getImage(id);
          return (
            <li key={id} style={{ flex: `${image.width / image.height} 1 0` }}>
              <Image
                src={image.src}
                width={image.width}
                height={image.height}
                alt={image.alt}
                sizes="(min-width: 640px) 33vw, 100vw"
                loading="eager"
                className={styles.photo}
              />
            </li>
          );
        })}
      </ul>

      <section id="celebrity" className={styles.section} aria-labelledby="celebrity-title">
        <h2 id="celebrity-title" className={styles.heading}>Celebrity Sourcing</h2>
        <ul className={styles.pair}>
          {celebrities.map((image) => (
            <li key={image.id}>
              <figure className={styles.figure}>
                <Image
                  src={image.src}
                  width={image.width}
                  height={image.height}
                  alt={image.alt}
                  sizes="(min-width: 640px) 28rem, 50vw"
                  className={styles.photo}
                />
                <figcaption>{image.alt}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      <section id="coverage" className={styles.section} aria-labelledby="coverage-title">
        <h2 id="coverage-title" className={styles.heading}>Media &amp; Stylists</h2>
        <p className={styles.sub}>Coverage &amp; Placements</p>
        <Gallery
          images={['pr/media-red', 'pr/media-patterned'].map(getImage)}
          className={styles.matched}
          sizes="(min-width: 640px) 32rem, 50vw"
        />
      </section>

      <section id="portfolio" className={styles.section} aria-labelledby="portfolio-title">
        <h2 id="portfolio-title" className={styles.heading}>Portfolio</h2>
        <Gallery images={getGroup('pr/fashion-')} className={styles.portfolio} sizes="(min-width: 1024px) 15rem, (min-width: 640px) 33vw, 50vw" />
      </section>

      <section id="press" className={styles.section} aria-labelledby="press-title">
        <h2 id="press-title" className={styles.heading}>Creative Consultancy</h2>
        <p className={styles.sub}>Impactful PR Approach · Scroll sideways to see more</p>
        {/* tabIndex lets keyboard users scroll the row with the arrow keys */}
        <ul className={styles.pressRow} tabIndex={0} aria-label="Press coverage">
          {getGroup('pr/press-')
            .filter((image) => /press-\d+$/.test(image.id))
            .map((image) => (
              <li key={image.id} className={styles.pressItem}>
                <Image
                  src={image.src}
                  width={image.width}
                  height={image.height}
                  alt={image.alt}
                  sizes="(min-width: 768px) 28rem, 90vw"
                  className={styles.pressImage}
                />
              </li>
            ))}
        </ul>
      </section>

      <section id="influencers" className={styles.section} aria-labelledby="influencers-title">
        <h2 id="influencers-title" className={styles.heading}>Influencers</h2>
        <Gallery images={getGroup('pr/influencer-')} className={styles.people} sizes="(min-width: 1024px) 13rem, (min-width: 640px) 25vw, 50vw" />
      </section>

      <section id="stylists" className={styles.section} aria-labelledby="stylists-title">
        <h2 id="stylists-title" className={styles.heading}>Stylists</h2>
        <Gallery images={getGroup('pr/stylist-')} className={styles.people} sizes="(min-width: 1024px) 13rem, (min-width: 640px) 25vw, 50vw" />
      </section>

      <ContactCta />
    </div>
  );
}
