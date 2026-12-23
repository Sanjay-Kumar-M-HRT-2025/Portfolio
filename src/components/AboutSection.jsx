import { CERTIFICATIONS, EDUCATION, PERSONAL_DETAILS } from '../data/portfolioData';

export default function AboutSection() {
  const languages = PERSONAL_DETAILS.languages.map((language) => language.name).join(', ');

  return (
    <section id="about" className="section shell about">
      <div className="about-figure">
        <img src="/images/stickers/sk-shringara.webp" alt="Sanjay in a black suit, smiling with a hand on his heart" loading="lazy" />
      </div>
      <div>
        <h2>A bit about me</h2>
        <p className="lead-text">
          I studied computer applications in Coimbatore, finished my MCA in May 2025 and started at
          Hyperready the next month. I like the part of the job where a rough idea turns into a screen
          someone can click.
        </p>
        <p className="muted">I speak {languages}.</p>

        <h3 className="about-heading">Education</h3>
        <ul className="records">
          {EDUCATION.map((item) => (
            <li key={item.degree}>
              <div>
                <strong>{item.degree}</strong>
                <span className="muted">
                  {item.institution}, {item.period}
                </span>
              </div>
              <span className="record-score">{item.score}</span>
            </li>
          ))}
        </ul>

        <h3 className="about-heading">Certificates</h3>
        <ul className="certificates">
          {CERTIFICATIONS.map((item) => (
            <li key={item.title}>{item.title}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
