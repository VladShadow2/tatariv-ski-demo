import { siteConfig } from '../config/site.ts'
import { publicUrl } from '../lib/publicUrl.ts'

export function HeroBanner() {
  const desktop = siteConfig.heroImage.trim()
  const mobile = siteConfig.heroImageMobile.trim()

  return (
    <section className="hero" id="top" aria-labelledby="page-title">
      <picture className="hero-media">
        {mobile ? <source media="(max-width: 959px)" srcSet={publicUrl(mobile)} /> : null}
        <img src={publicUrl(desktop || mobile)} alt="" />
      </picture>
      <div className="hero-scrim" aria-hidden="true" />
      <div className="wrap hero-copy">
        <p className="kicker">{siteConfig.locationLine}</p>
        <h1 id="page-title">{siteConfig.title}</h1>
        <p className="subtitle">{siteConfig.subtitle}</p>
        <div className="hero-actions">
          <a className="btn primary" href="#price">
            Переглянути прайс
          </a>
          <a className="btn ghost" href="#locations">
            Де нас знайти
          </a>
        </div>
      </div>
    </section>
  )
}
