import "./CV.css";

export default function CV() {
  const cvUrl = `${import.meta.env.BASE_URL}assets/cv/feri_cv.pdf`;

  return (
    <section id="cv">
      <div className="container">
        <p className="eyebrow">Player Profile</p>
        <h2 className="section-title">Download My CV</h2>

        <div className="cv-card pixel-border">
          <div className="cv-card__copy">
            <span className="cv-card__label">SAVE FILE</span>
            <h3 className="cv-card__title">Feri Ginanjar - CV</h3>
            <p className="cv-card__description">
              Download a PDF copy of my experience, education, and skills.
            </p>
          </div>

          <a
            className="cv-card__download"
            href={cvUrl}
            download="Feri-Ginanjar-CV.pdf"
            aria-label="Download Feri Ginanjar's CV as a PDF"
          >
            DOWNLOAD PDF
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
