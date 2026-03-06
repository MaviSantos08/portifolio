import "./Hero.css";
import fotoMaria from "../assets/minhafotoselfie.jpg";

export default function Hero() {
  return (
    <section id="inicio" className="hero-m">
      <div className="hero-grid">
        <div className="hero-info">
          <span className="badge">ESTUDANTE & DESENVOLVEDORA DE SISTEMAS </span>
          <h1>Maria Vitória <br /><span className="purple-glow">Santos</span></h1>
          <p>Explorando o universo do desenvolvimento no SESI SENAI</p>
          <p> Focada em criar layouts modernos e funcionais</p>
          <div className="hero-btns">
            <a href="#projetos" className="btn-p">Ver Trabalhos</a>
            <a href="#contato" className="btn-s">Contatos</a>
          </div>
        </div>
        <div className="hero-image">
          <div className="blob-bg"></div>
          <img src={fotoMaria} alt="Maria Vitória" weight="400" height="400"/>
        </div>
      </div>
    </section>
  );
}