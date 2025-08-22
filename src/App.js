import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import CorporateUniform from "./pages/CorporateUniform";
import IndustrialUniform from "./pages/IndustrialUniform";
import TShirtUniform from "./pages/TShirtUniform";
import SchoolUniform from "./pages/SchoolUniform";
import HealthcareUniform from "./pages/HealthcareUniform";
import HospitalityUniform from "./pages/HospitalityUniform";
import AviationUniform from "./pages/AviationUniform";
import SecurityUniform from "./pages/SecurityUniform";
import Contact from './pages/Contact';
import whatsappIcon from './images/whatsapp.png';


function App() {
  return (
    <div className="App">
      <Router>
        <Navbar />
         {/* WhatsApp floating icon */}
      <a
        href="https://wa.me/971581264868"  // Replace with your full number, like 971501234567
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
      >
<img src={whatsappIcon} alt="WhatsApp" />
      </a>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          {/* Service Pages */}
        <Route path="/services/corporate-uniform" element={<CorporateUniform />} />
        <Route path="/services/industrial-uniform" element={<IndustrialUniform />} />
        <Route path="/services/tshirt-uniform" element={<TShirtUniform />} />
        <Route path="/services/school-uniform" element={<SchoolUniform />} />
        <Route path="/services/healthcare-uniform" element={<HealthcareUniform />} />
        <Route path="/services/hospitality-uniform" element={<HospitalityUniform />} />
        <Route path="/services/aviation-uniform" element={<AviationUniform />} />
        <Route path="/services/security-uniform" element={<SecurityUniform />} />

          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </Router>
    </div>
  );
}

export default App;