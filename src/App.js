import './App.css';
import PlayersList from './PlayersList';

function App() {
  return (
    <main className="app-wrapper">
      <section className="hero">
        <h1>Cartes des joueurs</h1>
        <p>
          Une galerie express pour suivre nos stars favorites, leurs clubs, leurs numéros fétiches
          et quelques détails clés.
        </p>
      </section>
      <PlayersList />
    </main>
  );
}

export default App;
