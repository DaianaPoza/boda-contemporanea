import "./DressCode.css";

function DressCode() {
  return (
    <section
      className="dress-code"
      aria-labelledby="dress-code-title"
    >
      <div className="dress-code__container">
        <div className="dress-code__header">
          <span className="dress-code__line" />

          <h2
            className="dress-code__title"
            id="dress-code-title"
          >
            Dress code
          </h2>
        </div>

        <div className="dress-code__content">
          <span
            className="dress-code__square"
            aria-hidden="true"
          />

          <h3 className="dress-code__type">
            Formal
          </h3>

         

          <p className="dress-code__message">
            Agradecemos evitar el color blanco y sus
            tonalidades.
          </p>
        </div>

        <span className="dress-code__bottom-line" />
      </div>
    </section>
  );
}

export default DressCode;