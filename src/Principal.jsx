import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './Maqueta.css';
import PagInicio from './PagInicio.jsx';
import PagCarrusel from './PagCarrusel.jsx';
import PagGrilla from './PagGrilla.jsx';
import PagEstados from './PagEstados.jsx';
import PagLibre from './PagLibre.jsx';

function Principal() {
  return (
    <BrowserRouter>
      <div className="padre">
        <header className="c1">
          <h1>Portal Navideño</h1>
        </header>

        <nav className="c2">
          <Link to="/">1. Inicio</Link>
          <Link to="/carrusel">2. Carrusel</Link>
          <Link to="/grilla">3. Grilla</Link>
          <Link to="/estados">4. Estados</Link>
          <Link to="/libre">5. Libre</Link>
        </nav>

        <main className="c3">
          <Routes>
            <Route path="/" element={<PagInicio />} />
            <Route path="/carrusel" element={<PagCarrusel />} />
            <Route path="/grilla" element={<PagGrilla />} />
            <Route path="/estados" element={<PagEstados />} />
            <Route path="/libre" element={<PagLibre />} />
          </Routes>
        </main>

        <aside className="c4">
          <h3>Redes Sociales</h3>
          <ul className="list-unstyled">
            <li className="mb-2">
              <a href="https://facebook.com" target="_blank" rel="noreferrer">
                Facebook
              </a>
            </li>
            <li className="mb-2">
              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                Instagram
              </a>
            </li>
            <li className="mb-2">
              <a href="https://tiktok.com" target="_blank" rel="noreferrer">
                TikTok
              </a>
            </li>
          </ul>
        </aside>

        <footer className="c5">
          Portal Navideño — Lizbeth Cochi Mamani
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default Principal;