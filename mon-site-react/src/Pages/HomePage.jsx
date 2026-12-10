import { useState } from 'react';
import Header from '../componants/Header';
import AnimeFilter from '../componants/AnimeFilter';
import AnimeList from '../componants/AnimeList';
import Planning from '../componants/Planning';
import Footer from '../componants/Footer';
import { animes } from '../data/Animes.js';

export default function HomePage() {
  const [recherche, setRecherche] = useState('');
  const [genres, setGenres] = useState('');

  const animesFiltres = animes.filter((anime) =>
    anime.nom.toLowerCase().includes(recherche.toLowerCase()) &&
    (genres === '' || anime.genre.includes(genres))
  );

  return (
    <>
      <Header />
      <main id="contenu">
        <section id="catalogue" aria-labelledby="titre-catalogue">
          <h2 id="titre-catalogue">Catalogue</h2>
          <AnimeFilter
            recherche={recherche}
            onRecherche={setRecherche}
            genres={genres}
            onGenres={setGenres}
          />
          <p role="status">
            {animesFiltres.length} titre{animesFiltres.length > 1 ? 's' : ''}
          </p>
          <AnimeList animes={animesFiltres} />
        </section>
        <Planning />
      </main>
      <Footer />
    </>
  );
}