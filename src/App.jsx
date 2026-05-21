import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import ScrollHandler from './components/ScrollHandler'; 
import Contact from './components/Contact';
import Packages from './components/Packages';
import ServiceDetail from './components/ServiceDetail';


function App() {
  return (
    <BrowserRouter>
      <ScrollHandler /> 
      <Navbar />
      
      <Routes>
        {/* 1. HOME PAGE: All sections stacked, ending with Contact */}
        <Route 
          path="/" 
          element={
            <>
              <Hero />
              <About />
              <Services />
              <Gallery />
              <Contact />
            </>
          } 
        />
        
        {/* 2. PACKAGES PAGE */}
        <Route path="/packages" element={<Packages />} />
        <Route path="/service/:id" element={<ServiceDetail />} />
       
      </Routes>
    </BrowserRouter>
  );
}

export default App;