import { useRef, useState } from "react";
import "./Header.css";

import imagenHeader from "../../assets/images/header-boda.png";
 /*  import musicaBoda from "../../assets/audio/musica-boda.mp3"; */

function Header() {
  const audioRef = useRef(null);
  const [musicaActiva, setMusicaActiva] = useState(false);

  const controlarMusica = async () => {
    if (!audioRef.current) return;

    try {
      if (musicaActiva) {
        audioRef.current.pause();
        setMusicaActiva(false);
      } else {
        await audioRef.current.play();
        setMusicaActiva(true);
      }
    } catch (error) {
      console.error("No se pudo reproducir la música:", error);
    }
  };

  return (
    <header className="header">
      <img
        className="header__background"
        src={imagenHeader}
        alt="Clara y Tomás"
      />

      <div className="header__overlay" />

      <audio ref={audioRef} loop>
        {/* <source src={musicaBoda} type="audio/mpeg" /> */}
      </audio>

      <button
        className={`header__music ${
          musicaActiva ? "header__music--active" : ""
        }`}
        type="button"
        onClick={controlarMusica}
        aria-label={
          musicaActiva
            ? "Pausar música"
            : "Reproducir música"
        }
      >
        <span className="header__music-line" />
        <span className="header__music-line" />
        <span className="header__music-line" />
      </button>

      <div className="header__content">
        <div className="header__names-wrapper">
          <h1 className="header__names">
            <span>Clara</span>
            <span className="header__names-separator">/</span>
            <span>Tomás</span>
          </h1>
        </div>

        <div className="header__footer">
          <div className="header__date">
            <span className="header__date-line" />
            <p>20 MARZO 2027</p>
          </div>

          <p className="header__phrase">
            Una fecha. Un lugar. Nosotros.
          </p>
        </div>
      </div>
    </header>
  );
}

export default Header;