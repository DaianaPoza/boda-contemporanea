import "./Agenda.css";

function IconoIglesia() {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
    >
      <path d="M32 5v10" />
      <path d="M27 10h10" />
      <path d="M17 59V27l15-12 15 12v32" />
      <path d="M24 59V43a8 8 0 0 1 16 0v16" />
      <path d="M11 59h42" />
      <path d="M27 30h10" />
      <path d="M32 25v10" />
    </svg>
  );
}

function IconoFiesta() {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
    >
      <path d="M32 6v8" />
      <path d="M28 10h8" />
      <circle cx="32" cy="35" r="20" />
      <path d="M12 35h40" />
      <path d="M32 15c6 5 9 12 9 20s-3 15-9 20" />
      <path d="M32 15c-6 5-9 12-9 20s3 15 9 20" />
      <path d="M16 23h32" />
      <path d="M16 47h32" />
    </svg>
  );
}

function Agenda() {
  const ubicaciones = [
    {
      tipo: "Ceremonia",
      horario: "17:00",
      lugar: "Basílica del Sagrado Corazón de Jesús",
      ciudad: "La Plata, Buenos Aires",
      enlace:
        "https://www.google.com/maps/search/?api=1&query=Basílica+del+Sagrado+Corazón+de+Jesús+La+Plata",
      icono: <IconoIglesia />,
    },
    {
      tipo: "Fiesta",
      horario: "20:00",
      lugar: "Salón Vonharv",
      ciudad: "La Plata, Buenos Aires",
      enlace:
        "https://www.google.com/maps/search/?api=1&query=Salón+Vonharv+La+Plata",
      icono: <IconoFiesta />,
    },
  ];

  return (
    <section className="agenda">
      <div className="agenda__container">
        <div className="agenda__header">
          <span className="agenda__line" />

        
        </div>

        <div className="agenda__grid">
          {ubicaciones.map((ubicacion) => (
            <article
              className="agenda__item"
              key={ubicacion.tipo}
            >
              <div className="agenda__icon">
                {ubicacion.icono}
              </div>

              <div className="agenda__information">
                <h3 className="agenda__type">
                  {ubicacion.tipo}
                </h3>

                <p className="agenda__time">
                  {ubicacion.horario} h
                </p>

                <p className="agenda__place">
                  {ubicacion.lugar}
                </p>

                <p className="agenda__city">
                  {ubicacion.ciudad}
                </p>

                <a
                  className="agenda__button"
                  href={ubicacion.enlace}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Cómo llegar a ${ubicacion.lugar}`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 21s6-5.4 6-11a6 6 0 1 0-12 0c0 5.6 6 11 6 11Z" />
                    <circle cx="12" cy="10" r="2" />
                  </svg>

                  Cómo llegar
                </a>
              </div>
            </article>
          ))}
        </div>

        <span className="agenda__bottom-line" />
      </div>
    </section>
  );
}

export default Agenda;