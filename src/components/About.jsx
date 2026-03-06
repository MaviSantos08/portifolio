import "./About.css";

const SKILLS = ["React", "JavaScript", "CSS modern", "Figma", "Node.js", "Git"];

export default function About() {
  return (
    <section id="sobre" className="about-m">
      <div className="about-container">
        <div className="about-text">
          <span className="subtitle">MINHA JORNADA</span>
          <h2>Desenvolvendo com <span className="purple">propósito.</span></h2>
          <p>
            Olá! Sou a Maria Vitória Santos, estudante do SESI SENAI. Adoro o desafio de transformar 
            problemas complexos em interfaces simples e intuitivas. Meu foco é aprender 
            tecnologias modernas para criar soluções que impactam pessoas.
          </p>
        </div>
        
        <div className="skills-grid">
          {SKILLS.map((skill) => (
            <div key={skill} className="skill-box">
              <span className="dot"></span>
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}