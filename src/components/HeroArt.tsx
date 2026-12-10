import { useState } from 'react'
import { demoConfig } from '../config/demo.ts'
import { publicUrl } from '../lib/publicUrl.ts'

export function HeroArt() {
  const [failed, setFailed] = useState(false)
  const desktop = demoConfig.heroImage.trim()
  const mobile = demoConfig.heroImageMobile.trim()
  const image = desktop || mobile

  if (image && !failed) {
    return (
      <div className="hero-scene hero-photo">
        <picture>
          {mobile ? <source media="(max-width: 959px)" srcSet={publicUrl(mobile)} /> : null}
          <img src={publicUrl(image)} alt="" onError={() => setFailed(true)} />
        </picture>
      </div>
    )
  }

  return (
    <div className="hero-scene" aria-hidden="true">
      <div className="ridge ridge-back" />
      <div className="ridge ridge-mid" />
      <div className="spruce spruce-a" />
      <div className="spruce spruce-b" />
      <div className="spruce spruce-c" />
      <div className="chalet">
        <span />
      </div>
      <div className="ridge ridge-front" />
    </div>
  )
}
