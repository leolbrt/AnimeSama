import { jours } from '../data/Planning';

export default function Planning() {
  return (
    <section id="planning" aria-labelledby="titre-planning">
      <h2 id="titre-planning">Planning de la semaine</h2>
      <div className="week">
        {jours.map((j) => (
          <article key={j.id}>
            <h3>{j.jour}</h3>
            <p>{j.programme}</p>
          </article>
        ))}
      </div>
    </section>
  );
}