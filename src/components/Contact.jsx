import { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const emailMaria = "maria.vitoria.sontos0804@gmail.com"; 

  const handleCopy = () => {
    navigator.clipboard.writeText(emailMaria);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contato" className="contact-m">
      <div className="contact-box-m">
        <span className="section-label-m"> — VAMOS CONVERSAR...</span>
        <h2>Tens um projeto em mente?<br /><span className="purple-text">Bora realizar.</span></h2>
        <p>Estou disponível para novas oportunidades, colaborações ou apenas para trocar uma ideia sobre código.</p>
        
        <div className="contact-actions-m">
          <button onClick={handleCopy} className="btn-copy-m">
            {copied ? "✓ E-mail copiado!" : "📋 Copiar e-mail"}
          </button>
          
          <div className="social-grid-m">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="social-link-m">GitHub</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-link-m">LinkedIn</a>
          </div>
        </div>

        <div className="direct-email-m">
          Ou envia diretamente para: <strong>{emailMaria}</strong>
        </div>
      </div>
    </section>
  );
}