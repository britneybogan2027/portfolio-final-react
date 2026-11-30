
import { useEffect } from "react";
import {
  HashRouter,
  Routes,
  Route,
  useLocation
} from "react-router-dom";

import "./App.css";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

// Update the browser title when the page changes.
function PageTitle() {
  const location = useLocation();

  useEffect(() => {
    const pageTitles = {
      "/": "Home | Britney Bogan",
      "/about": "About Me | Britney Bogan",
      "/projects": "Projects | Britney Bogan",
      "/contact": "Contact | Britney Bogan"
    };

    document.title =
      pageTitles[location.pathname] ||
      "Britney Bogan | Computer Science Portfolio";

  }, [location.pathname]);

  return null;
}

function App() {
  return (
    <HashRouter>
      <PageTitle />

      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </HashRouter>
  );
}

export default App;
