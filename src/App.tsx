
import Hero from './components/Hero';
import About from './components/About';
import Methodology from './components/Methodology';
import Experience from './components/Experience';
import Results from './components/Results';
import Benefits from './components/Benefits';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-emerald-500/30">
      <Hero />
      <About />
      <Methodology />
      <Experience />
      <Results />
      <Benefits />
      <Footer />
    </div>
  );
}

export default App;
