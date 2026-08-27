import { useState } from "react";
import "./Confirmacion.css";

const datosIniciales = {
  nombre_apellido: "",
  asiste: "",
  cantidad_invitados: 1,
  tiene_restriccion: false,
  restriccion: "",
};

function Confirmacion() {
  const [formulario, setFormulario] =
    useState(datosIniciales);

  const [estado, setEstado] = useState("inicial");
  const [mensajeError, setMensajeError] = useState("");

  /*
   * Este identificador permite separar las respuestas
   * de diferentes eventos dentro de Supabase.
   */
  const eventoId = "casamiento-clara-tomas-2027";

  const modificarCampo = (evento) => {
    const { name, value } = evento.target;

    setFormulario((datosAnteriores) => ({
      ...datosAnteriores,
      [name]: value,
    }));
  };

  const modificarAsistencia = (evento) => {
    const asiste = evento.target.value;

    setFormulario((datosAnteriores) => ({
      ...datosAnteriores,
      asiste,

      cantidad_invitados:
        asiste === "si"
          ? Math.max(
              1,
              datosAnteriores.cantidad_invitados
            )
          : 1,

      tiene_restriccion:
        asiste === "si"
          ? datosAnteriores.tiene_restriccion
          : false,

      restriccion:
        asiste === "si"
          ? datosAnteriores.restriccion
          : "",
    }));

    setMensajeError("");
  };

  const modificarRestriccion = (evento) => {
    const tieneRestriccion =
      evento.target.value === "si";

    setFormulario((datosAnteriores) => ({
      ...datosAnteriores,
      tiene_restriccion: tieneRestriccion,

      restriccion: tieneRestriccion
        ? datosAnteriores.restriccion
        : "",
    }));
  };

  const aumentarInvitados = () => {
    setFormulario((datosAnteriores) => ({
      ...datosAnteriores,

      cantidad_invitados: Math.min(
        20,
        datosAnteriores.cantidad_invitados + 1
      ),
    }));
  };

  const disminuirInvitados = () => {
    setFormulario((datosAnteriores) => ({
      ...datosAnteriores,

      cantidad_invitados: Math.max(
        1,
        datosAnteriores.cantidad_invitados - 1
      ),
    }));
  };

  const enviarFormulario = async (evento) => {
    evento.preventDefault();

    setEstado("enviando");
    setMensajeError("");

    const nombreLimpio =
      formulario.nombre_apellido.trim();

    const restriccionLimpia =
      formulario.restriccion.trim();

    if (!nombreLimpio) {
      setEstado("error");

      setMensajeError(
        "Por favor, ingresá tu nombre y apellido."
      );

      return;
    }

    if (!formulario.asiste) {
      setEstado("error");

      setMensajeError(
        "Por favor, indicá si vas a asistir."
      );

      return;
    }

    if (
      formulario.asiste === "si" &&
      formulario.tiene_restriccion &&
      !restriccionLimpia
    ) {
      setEstado("error");

      setMensajeError(
        "Por favor, indicá cuál es la restricción alimentaria."
      );

      return;
    }

    try {
      const { error } = await supabase
        .from("confirmaciones")
        .insert([
          {
            evento_id: eventoId,

            nombre_apellido: nombreLimpio,

            asiste:
              formulario.asiste === "si",

            cantidad_invitados:
              formulario.asiste === "si"
                ? formulario.cantidad_invitados
                : 0,

            tiene_restriccion:
              formulario.asiste === "si"
                ? formulario.tiene_restriccion
                : false,

            restriccion:
              formulario.asiste === "si" &&
              formulario.tiene_restriccion
                ? restriccionLimpia
                : null,
          },
        ]);

      if (error) {
        throw error;
      }

      setFormulario(datosIniciales);
      setEstado("enviado");
    } catch (error) {
      console.error(
        "Error al enviar la confirmación:",
        error
      );

      setEstado("error");

      setMensajeError(
        "No pudimos enviar tu respuesta. Por favor, intentá nuevamente."
      );
    }
  };

  const enviarOtraRespuesta = () => {
    setFormulario(datosIniciales);
    setMensajeError("");
    setEstado("inicial");
  };

  if (estado === "enviado") {
    return (
      <section className="confirmacion">
        <div className="confirmacion__container">
          <div className="confirmacion__success">
            <span
              className="confirmacion__success-icon"
              aria-hidden="true"
            >
              ✓
            </span>

            <p className="confirmacion__eyebrow">
              Respuesta recibida
            </p>

            <h2 className="confirmacion__success-title">
              ¡Muchas gracias!
            </h2>

            <p className="confirmacion__success-text">
              Guardamos correctamente tu respuesta.
            </p>

            <button
              className="confirmacion__new-response"
              type="button"
              onClick={enviarOtraRespuesta}
            >
              Enviar otra respuesta
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className="confirmacion"
      aria-labelledby="confirmacion-title"
    >
      <div className="confirmacion__container">
        <span className="confirmacion__top-line" />

        <div className="confirmacion__header">
          <p className="confirmacion__eyebrow">
            Queremos contar con vos
          </p>

          <h2
            className="confirmacion__title"
            id="confirmacion-title"
          >
            Confirmar asistencia
          </h2>

          <p className="confirmacion__description">
            Por favor, completá tus datos y confirmá si
            vas a acompañarnos.
          </p>
        </div>

        <form
          className="confirmacion__form"
          onSubmit={enviarFormulario}
        >
          {/* Nombre y apellido */}

          <div className="confirmacion__field confirmacion__field--full">
            <label htmlFor="nombre_apellido">
              Nombre y apellido
            </label>

            <input
              id="nombre_apellido"
              name="nombre_apellido"
              type="text"
              value={formulario.nombre_apellido}
              onChange={modificarCampo}
              placeholder="Ingresá tu nombre completo"
              autoComplete="name"
              required
            />
          </div>

          {/* Asistencia */}

          <fieldset className="confirmacion__attendance">
            <legend>
              ¿Vas a asistir?
            </legend>

            <div className="confirmacion__attendance-options">
              <label
                className={`confirmacion__attendance-option ${
                  formulario.asiste === "si"
                    ? "confirmacion__attendance-option--selected"
                    : ""
                }`}
              >
                <input
                  type="radio"
                  name="asiste"
                  value="si"
                  checked={formulario.asiste === "si"}
                  onChange={modificarAsistencia}
                  required
                />

                <span>Sí, voy a asistir</span>
              </label>

              <label
                className={`confirmacion__attendance-option ${
                  formulario.asiste === "no"
                    ? "confirmacion__attendance-option--selected"
                    : ""
                }`}
              >
                <input
                  type="radio"
                  name="asiste"
                  value="no"
                  checked={formulario.asiste === "no"}
                  onChange={modificarAsistencia}
                  required
                />

                <span>No podré asistir</span>
              </label>
            </div>
          </fieldset>

          {/* Estos campos aparecen solamente si asiste */}

          {formulario.asiste === "si" && (
            <>
              <div className="confirmacion__field">
                <label>
                  Cantidad de invitados
                </label>

                <div className="confirmacion__quantity">
                  <button
                    type="button"
                    onClick={disminuirInvitados}
                    aria-label="Disminuir invitados"
                    disabled={
                      formulario.cantidad_invitados <= 1
                    }
                  >
                    −
                  </button>

                  <output
                    aria-label={`${formulario.cantidad_invitados} invitados`}
                  >
                    {formulario.cantidad_invitados}
                  </output>

                  <button
                    type="button"
                    onClick={aumentarInvitados}
                    aria-label="Aumentar invitados"
                    disabled={
                      formulario.cantidad_invitados >= 20
                    }
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="confirmacion__field">
                <label htmlFor="tiene_restriccion">
                  ¿Tenés alguna restricción alimentaria?
                </label>

                <select
                  id="tiene_restriccion"
                  name="tiene_restriccion"
                  value={
                    formulario.tiene_restriccion
                      ? "si"
                      : "no"
                  }
                  onChange={modificarRestriccion}
                >
                  <option value="no">
                    No
                  </option>

                  <option value="si">
                    Sí
                  </option>
                </select>
              </div>

              {formulario.tiene_restriccion && (
                <div className="confirmacion__field confirmacion__field--full">
                  <label htmlFor="restriccion">
                    Contanos cuál
                  </label>

                  <textarea
                    id="restriccion"
                    name="restriccion"
                    value={formulario.restriccion}
                    onChange={modificarCampo}
                    placeholder="Por ejemplo: celiaquía, vegetarianismo o alergias"
                    rows="3"
                    required
                  />
                </div>
              )}
            </>
          )}

          {/* Mensaje de error */}

          {estado === "error" && (
            <p
              className="confirmacion__error"
              role="alert"
            >
              {mensajeError}
            </p>
          )}

          {/* Enviar */}

          <button
            className="confirmacion__submit"
            type="submit"
            disabled={estado === "enviando"}
          >
            {estado === "enviando"
              ? "Enviando..."
              : "Enviar respuesta"}
          </button>
        </form>

        <p className="confirmacion__deadline">
          Por favor, confirmá tu asistencia antes del
          20 de febrero de 2027.
        </p>
      </div>
    </section>
  );
}

export default Confirmacion;