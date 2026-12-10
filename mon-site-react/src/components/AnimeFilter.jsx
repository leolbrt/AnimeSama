export default function AnimeFilter({ recherche, onRecherche, genres, onGenres }) {
  return (
    <div className="filters" role="search">
      <label>
        Rechercher un titre
        <input
          type="search"
          value={recherche}
          onChange={(e) => onRecherche(e.target.value)}
        />
      </label>
      <label>
        Genre
        <select value={genres} onChange={(e) => onGenres(e.target.value)}>
          <option value="">Tous les genres</option>
          <option value="Action">Action</option>
          <option value="Aventure">Aventure</option>
          <option value="Comédie">Comédie</option>
        </select>
      </label>
    </div>
  );
}