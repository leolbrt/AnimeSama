import AnimeCard from './AnimeCard';

export default function AnimeList({ animes }) {
  return (
    <ul id="grid" className="grid">
      {animes.map((anime) => (
        <AnimeCard key={anime.id} {...anime} />
      ))}
    </ul>
  );
}