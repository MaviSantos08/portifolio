import "./Gallery.css";

const TRABALHOS = [
  { id: 1, nome: "Projeto SENAI", tag: "HTML/CSS" },
  { id: 2, nome: "App React", tag: "Frontend" }
];

export default function Gallery() {
  return (
    <section id="projetos" className="gal-m">
      <h2 className="title-section">Projetos <span>Recentes</span></h2>
      <div className="grid-m">
        {TRABALHOS.map(item => (
          <div key={item.id} className="card-m">
            <div className="card-overlay"></div>
            <h3>{item.nome}</h3>
            <span>{item.tag}</span>
          </div>
        ))}
      </div>
    </section>
  );
}