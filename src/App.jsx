import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Hero from './components/Hero';
import Resume from './components/Resume';
import Projects from './components/Projects';
import About from './components/About';
import Architecture from './components/Architecture';
import Contact from './components/Contact';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FixedResumeBtn from './components/FixedResumeBtn';
import CustomCursor from './components/CustomCursor';
import BackToTop from './components/BackToTop';

function App() {
  return (
    <Router>
      <CustomCursor />
      
      {/* Global Background Gradient */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="min-h-screen cursor-none relative z-10"> {/* Hide default cursor */}
        <Navbar />
        <FixedResumeBtn />
        <main>
          <Routes>
            <Route path="/" element={
              <>
                <Hero />
                <Resume />
                <Projects />
                <About />
                <Architecture />
                <Contact />
              </>
            } />
            {/* Add more routes here if needed */}
          </Routes>
        </main>
        <Footer />
        <BackToTop />
      </div>
    </Router>
  );
}

export default App;
