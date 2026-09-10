import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [pokemon, setPokemon] = useState([]);
  const [clickedCards, setClickedCards] = useState([]);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);

  useEffect(() => {
    async function getPokemon() {
      const names = [
      "pikachu",
      "charmander",
      "bulbasaur",
      "squirtle",
      "eevee",
      "snorlax",
      "mewtwo",
      "psyduck",
      "jigglypuff",
      "gengar",
      "dragonite",
      "lapras",
      "vulpix",
      "machop",
      "geodude",
      "onix",
      ];

      const pokemonData = [];

      for (const name of names) {
        const response = await fetch(
          `https://pokeapi.co/api/v2/pokemon/${name}`
        );

        const data = await response.json();

        pokemonData.push({
          id: data.id,
          name: data.name,
          image: data.sprites.front_default,
        });
      }

      setPokemon(shuffle(pokemonData));
    }

    getPokemon();
  }, []);

  function shuffle(cards) {
    return [...cards].sort(() => Math.random() - 0.5);
  }

  function handleClick(id) {
    if (clickedCards.includes(id)) {
      setScore(0);
      setClickedCards([]);
    } else {
      const newScore = score + 1;

      setScore(newScore);
      setClickedCards([...clickedCards, id]);

      if (newScore > bestScore) {
        setBestScore(newScore);
      }
    }

    setPokemon(shuffle(pokemon));
  }

  return (
    <div className="app">
      <h1>Pokémon Memory Game</h1>

      <p>Click each Pokémon only once!</p>

      <div className="scores">
        <h2>Score: {score}</h2>
        <h2>Best Score: {bestScore}</h2>
      </div>

      <div className="cards">
        {pokemon.map((item) => (
          <div
            className="card"
            key={item.id}
            onClick={() => handleClick(item.id)}
          >
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;