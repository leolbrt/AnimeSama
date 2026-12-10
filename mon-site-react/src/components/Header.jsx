import { useState } from 'react';
import ThemeToggle from './ThemeToggle';
import { NavLink } from 'react-router';

export default function Header() {
  const [menuOuvert, setMenuOuvert] = useState(false);

  return (
    <header>
      <a className="evitement" href="#contenu">Aller au contenu</a>
      <NavLink className="brand" to="/">Anime Sama</NavLink>
      <button
        id="menu-btn"
        type="button"
        aria-expanded={menuOuvert}
        aria-controls="menu"
        onClick={() => setMenuOuvert(!menuOuvert)}
      >
        Menu
      </button>
      <nav id="menu" className={menuOuvert ? 'open' : ''} aria-label="Navigation principale">
        <NavLink to="/catalogue" onClick={() => setMenuOuvert(false)}>Catalogue</NavLink>
        <NavLink to="/planning" onClick={() => setMenuOuvert(false)}>Planning</NavLink>
        <NavLink to="/apropos" onClick={() => setMenuOuvert(false)}>À propos</NavLink>
      </nav>
      <ThemeToggle />
    </header>
  );
}