import { demoConfig, mapLink } from '../config/demo.ts'

export function Footer() {
  const phone = (demoConfig.contactPhone || demoConfig.phone).trim()
  const tel = phone.replace(/[^\d+]/g, '')
  const instagram = demoConfig.instagramUrl.trim()
  const hours = demoConfig.openingHours.trim()

  return (
    <footer className="site-footer" id="contacts">
      <div className="wrap footer-grid">
        <div>
          <h2>Де забрати спорядження</h2>
          <p className="footer-address">{demoConfig.address}</p>
          <a className="btn route" href={mapLink()} target="_blank" rel="noopener noreferrer">
            Прокласти маршрут
          </a>
        </div>
        <div className="footer-contacts">
          <p className="footer-name">{demoConfig.rentalName}</p>
          {phone && tel ? <a href={`tel:${tel}`}>{phone}</a> : null}
          {instagram ? (
            <a href={instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          ) : null}
          {hours ? <p>{hours}</p> : null}
        </div>
      </div>
      <p className="wrap disclaimer">Ціни, комплекти та заявки наведено для демонстрації</p>
    </footer>
  )
}
