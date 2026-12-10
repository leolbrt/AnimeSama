import { useState } from 'react';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  const [menuOuvert, setMenuOuvert] = useState(false);

  return (
    <header>
      <a className="evitement" href="#contenu">Aller au contenu</a>
      <a className="brand" href="#">Anime Sama</a>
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
        <a href="#catalogue" onClick={() => setMenuOuvert(false)}>Catalogue</a>
        <a href="#planning" onClick={() => setMenuOuvert(false)}>Planning</a>
        <a href="#apropos" onClick={() => setMenuOuvert(false)}>À propos</a>
      </nav>
      <ThemeToggle />
    </header>
  );
}