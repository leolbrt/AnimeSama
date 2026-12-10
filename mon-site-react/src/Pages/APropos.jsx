export default function APropos() {
  return (
    <main id="contenu">
      <h1>À propos</h1>

      <section aria-labelledby="titre-projet">
        <h2 id="titre-projet">Le projet</h2>
        <p>Faire une copie de Anime Sama à des fins éducatives puis le migrer en REACT</p>
      </section>

      <section aria-labelledby="titre-techno">
        <h2 id="titre-techno">Technologies utilisées</h2>
        <ul>
          <li>HTML 5 sémantique</li>
          <li>CSS 3</li>
          <li>Javascript</li>
          <li>React</li>
          <li>npm</li>
        </ul>
      </section>

      <section aria-labelledby="titre-images">
        <h2 id="titre-images">Images et crédits</h2>
        <p>Toutes les images sont tirées du Wikipédia de chaque animé et utilisées à des fins éducatives.</p>
      </section>
    </main>
  );
}