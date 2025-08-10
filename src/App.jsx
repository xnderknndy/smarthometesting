import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./assets/Home";
import About from "./assets/About";
import Contact from "./assets/Contact";
import Temperature from "./assets/Temperature";
import './App.css';

export default function App() {
  return (
    <Router>
      <nav className="navbar">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/about" className="nav-link">About</Link>
        <Link to="/contact" className="nav-link">Contact</Link>
        <Link to="/temperature" className="nav-link">Temperature</Link>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/temperature" element={<Temperature />} />
        </Routes>
      </main>
    </Router>
  );
}
