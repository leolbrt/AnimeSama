export default function AnimeCard({ nom, genre, image }) {
  return (
    <li data-genre={genre}>
      <img className="poster" src={image} alt={nom} />
      <h3>{nom}</h3>
      <p>{genre}</p>
    </li>
  );
}