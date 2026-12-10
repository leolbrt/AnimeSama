import { useState } from 'react';
import AnimeFilter from '../components/AnimeFilter';
import AnimeList from '../components/AnimeList';
import { animes } from '../data/Animes';

export default function CataloguePage() {
    const [recherche, setRecherche] = useState('');
    const [genres, setGenres] = useState('');
  
    const animesFiltres = animes.filter((anime) =>
      anime.nom.toLowerCase().includes(recherche.toLowerCase()) &&
      (genres === '' || anime.genre.includes(genres))
    );

  return (
    <main id="contenu">
      <h1>Catalogue</h1>
      <section id="catalogue" aria-labelledby="titre-catalogue">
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
    </main>
  );
}