import { BrowserRouter, Routes, Route } from "react-router-dom";

// Components
import Header from "./components/Header";
import Footer from "./components/Footer";

// Home Sections
import BackgroundVideo from "./components/BackgroundVideo";
import Hero from "./components/Hero";
import BlockchainSection from "./components/BlockchainSection";
import HowArgusWorks from "./components/HowArgusWorks";
import ServicesSection from "./components/ServicesSection";

// Pages
import Developer from "./pages/Developer";
import Signup from "./pages/Signup";
import Support from "./pages/Support";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import About from "./pages/About";

export default function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* HOME */}
        <Route
          path="/"
          element={
            <>
              <BackgroundVideo />
              <Header />
              <Hero />
              <BlockchainSection />
              <HowArgusWorks />
              <ServicesSection />
              <Footer />
            </>
          }
        />

        {/* SIMPLE HTML PAGE ROUTES */}
        <Route path="/developer" element={<Developer />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/support" element={<Support />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/about" element={<About />} />

      </Routes>
      
    </BrowserRouter>
  );
}
