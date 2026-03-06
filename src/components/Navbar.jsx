import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar-m">
      <div className="logo-m">MAVI<span>.dev</span></div>
      <div className="links-m">
        <a href="#inicio">Início</a>
        <a href="#projetos">Projetos</a>
        <a href="#contato">Contato</a>
      </div>
    </nav>
  );
}