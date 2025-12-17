
import { Routes, Route } from "react-router-dom";
import Footer from "./components/Footer";
import Tours from "./pages/Tours";
import Contact from "./pages/Contact";
import Hero from "./components/Hero";
import { Home } from "./pages/Home";
import About from "./pages/About";
import Blog from "./pages/Blog";
import Destination from "./pages/Destination";


export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/hero" element={<Hero />} />
          <Route path="/tours" element={<Tours />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/Blog" element={<Blog />} />
          <Route path="/About" element={<About />} />
          <Route path="/Destination" element={<Destination />} />
     
     
     
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
