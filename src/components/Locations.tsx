import { routeHref, routeLabel, siteConfig, telHref } from '../config/site.ts'

export function Locations() {
  return (
    <section className="band" id="locations" aria-labelledby="locations-title">
      <div className="wrap">
        <h2 id="locations-title">Точки прокату</h2>
        <div className="location-list">
          {siteConfig.locations.map((location) => {
            const phone = location.phone.trim()
            const hours = location.openingHours.trim()
            const call = telHref(phone)
            const route = routeHref(location)
            const embed = location.mapEmbedUrl.trim()
            return (
              <article className="location-card" key={location.id}>
                <div className="location-main">
                  <div className="location-contacts">
                    <h3>{location.name}</h3>
                    {location.address.trim() ? <p>{location.address}</p> : null}
                    {phone ? <p><a href={call}>{phone}</a></p> : null}
                    {hours ? <p>{hours}</p> : null}
                    <div className="location-actions">
                      {call ? (
                        <a className="btn primary" href={call}>
                          Подзвонити
                        </a>
                      ) : null}
                      {route && !route.startsWith('tel:') ? (
                        <a className="btn line" href={route} target="_blank" rel="noopener noreferrer">
                          {routeLabel(location)}
                        </a>
                      ) : null}
                    </div>
                  </div>
                  {embed ? (
                    <iframe
                      className="map-frame"
                      title={`Карта: ${location.name}`}
                      src={embed}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  ) : null}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
