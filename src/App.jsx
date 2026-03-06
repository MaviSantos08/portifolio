import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Gallery from "./components/gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

export default function App() {
  return (
    <div className="app-maria">
      {/* Aqui é onde a mágica acontece: chamamos cada componente por ordem */}
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Gallery />
      </main>

      <Contact />
      <Footer />
    </div>
  );
}