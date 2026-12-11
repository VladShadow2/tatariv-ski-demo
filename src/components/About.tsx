import { siteConfig } from '../config/site.ts'

export function About() {
  if (siteConfig.about.length === 0) return null
  return (
    <section className="band" id="about" aria-labelledby="about-title">
      <div className="wrap about-copy">
        <h2 id="about-title">Про нас</h2>
        {siteConfig.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  )
}
