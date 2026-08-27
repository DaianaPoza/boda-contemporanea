import "./AlbumFotos.css";

function AlbumFotos() {
  const enlaceAlbum =
    "https://www.elgrandia.events/album/casamiento-sofi-y-manu";

  return (
    <section
      className="album-fotos"
      aria-labelledby="album-fotos-title"
    >
      <div className="album-fotos__container">
        <span className="album-fotos__top-line" />

        <div className="album-fotos__content">
          <div
            className="album-fotos__icon"
            aria-hidden="true"
          >
            <svg viewBox="0 0 64 64">
              <path d="M18 20h8l3-5h10l3 5h8a6 6 0 0 1 6 6v22a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6V26a6 6 0 0 1 6-6h4Z" />

              <circle cx="32" cy="37" r="10" />

              <path d="M48 28h.01" />
            </svg>
          </div>

          <div className="album-fotos__information">
            <p className="album-fotos__eyebrow">
              Nuestro álbum
            </p>

            <h2
              className="album-fotos__title"
              id="album-fotos-title"
            >
              Compartí tus fotos
            </h2>

            <p className="album-fotos__description">
              Queremos guardar cada momento de este día.
              Subí las fotos que captures durante la celebración
              y ayudanos a completar nuestro álbum.
            </p>

            <a
              className="album-fotos__button"
              href={enlaceAlbum}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M12 16V4" />
                <path d="m7 9 5-5 5 5" />
                <path d="M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
              </svg>

              Subir fotos
            </a>
          </div>
        </div>

        <span className="album-fotos__bottom-line" />
      </div>
    </section>
  );
}

export default AlbumFotos;