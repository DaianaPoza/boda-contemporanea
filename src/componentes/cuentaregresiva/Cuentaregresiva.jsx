import { useEffect, useState } from "react";
import "./Cuentaregresiva.css";

function Cuentaregresiva() {
  /*
   * Fecha del evento:
   * 20 de marzo de 2027, 20:00 h, Argentina.
   *
   * -03:00 representa el huso horario argentino.
   */
  const fechaEvento = new Date("2027-03-20T20:00:00-03:00");

  const calcularTiempoRestante = () => {
    const ahora = new Date();
    const diferencia = fechaEvento.getTime() - ahora.getTime();

    if (diferencia <= 0) {
      return {
        dias: 0,
        horas: 0,
        minutos: 0,
        segundos: 0,
      };
    }

    return {
      dias: Math.floor(diferencia / (1000 * 60 * 60 * 24)),

      horas: Math.floor(
        (diferencia / (1000 * 60 * 60)) % 24
      ),

      minutos: Math.floor(
        (diferencia / (1000 * 60)) % 60
      ),

      segundos: Math.floor(
        (diferencia / 1000) % 60
      ),
    };
  };

  const [tiempo, setTiempo] = useState(calcularTiempoRestante);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setTiempo(calcularTiempoRestante());
    }, 1000);

    return () => clearInterval(intervalo);
  }, []);

  const unidades = [
    {
      valor: tiempo.dias,
      etiqueta: "Días",
    },
    {
      valor: tiempo.horas,
      etiqueta: "Horas",
    },
    {
      valor: tiempo.minutos,
      etiqueta: "Minutos",
    },
    {
      valor: tiempo.segundos,
      etiqueta: "Segundos",
    },
  ];

  const agregarCero = (numero) => {
    return numero.toString().padStart(2, "0");
  };

  return (
    <section
      className="cuenta-regresiva"
      aria-label="Cuenta regresiva para la boda"
    >
      <div className="cuenta-regresiva__container">
        {unidades.map((unidad, index) => (
          <div
            className="cuenta-regresiva__item"
            key={unidad.etiqueta}
          >
            <div className="cuenta-regresiva__content">
              <span className="cuenta-regresiva__number">
                {agregarCero(unidad.valor)}
              </span>

              <span className="cuenta-regresiva__label">
                {unidad.etiqueta}
              </span>
            </div>

            {index < unidades.length - 1 && (
              <span
                className="cuenta-regresiva__divider"
                aria-hidden="true"
              />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Cuentaregresiva;