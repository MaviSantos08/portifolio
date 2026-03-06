import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer-m">
      <div className="footer-content">
        <div className="footer-logo">M<span>V</span>S</div>
        <p>Feito com paixão pela tecnologia.</p>
        <div className="social-links">
          <a href="#">LinkedIn</a>
          <a href="#">GitHub</a>
          <a href="#">Instagram</a>
        </div>
        <div className="copyright">
          © {new Date().getFullYear()} Maria Vitória Santos — SENAI
        </div>
      </div>
    </footer>
  );
}