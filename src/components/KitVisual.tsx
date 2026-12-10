import { useState } from 'react'
import { publicUrl } from '../lib/publicUrl.ts'

export function KitVisual({ category, image }: { category: string; image: string }) {
  const [failed, setFailed] = useState(false)
  const src = image.trim()

  if (src && !failed) {
    return (
      <div className="kit-visual photo">
        <img src={publicUrl(src)} alt="" onError={() => setFailed(true)} />
      </div>
    )
  }

  const kind = category === 'snowboard' || category === 'kids' ? category : 'skis'

  return (
    <div className={`kit-visual ${kind}`} aria-hidden="true">
      {kind === 'snowboard' ? (
        <span className="board" />
      ) : (
        <>
          <span className="ski ski-a" />
          <span className="ski ski-b" />
          {kind === 'kids' ? <span className="helmet" /> : <span className="poles" />}
        </>
      )}
    </div>
  )
}
