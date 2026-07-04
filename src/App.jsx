import { useState } from "react";
import "./App.css";

import australia from "./assets/flags/australia.png";
import brazil from "./assets/flags/brazil.png";
import canada from "./assets/flags/canada.png";
import france from "./assets/flags/france.png";
import germany from "./assets/flags/germany.png";
import italy from "./assets/flags/italy.png";
import japan from "./assets/flags/japan.png";
import mexico from "./assets/flags/mexico.png";
import southAfrica from "./assets/flags/south-africa.png";
import southKorea from "./assets/flags/south-korea.png";

const countries = [
  { name: "Australia", flag: australia },
  { name: "Brazil", flag: brazil },
  { name: "Canada", flag: canada },
  { name: "France", flag: france },
  { name: "Germany", flag: germany },
  { name: "Italy", flag: italy },
  { name: "Japan", flag: japan },
  { name: "Mexico", flag: mexico },
  { name: "South Africa", flag: southAfrica },
  { name: "South Korea", flag: southKorea }
];

function getRandomCountry() {
  const randomIndex = Math.floor(Math.random() * countries.length);
  return countries[randomIndex];
}

export default function App() {
  const [currentCountry, setCurrentCountry] = useState(getRandomCountry());
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("");
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [answered, setAnswered] = useState(false);

  function checkGuess() {
    if (
      guess.trim().toLowerCase() ===
      currentCountry.name.toLowerCase()
    ) {
      setMessage("✅ Correct! +100 XP");
      setScore(score + 100);
      setStreak(streak + 1);
    } else {
      setMessage(`❌ Wrong! It was ${currentCountry.name}`);
      setStreak(0);
    }

    setAnswered(true);
  }

  function nextCountry() {
    setCurrentCountry(getRandomCountry());
    setGuess("");
    setMessage("");
    setAnswered(false);
  }

  return (
    <div className="app">
      <div className="blob blob-one"></div>
      <div className="blob blob-two"></div>

      <main className="game-card">
        <h1>🌍 GeoRush</h1>
        <p className="tagline">Guess the country. Build your streak.</p>

        <div className="stats">
          <div className="stat-box">⭐ XP: {score}</div>
          <div className="stat-box">🔥 Streak: {streak}</div>
        </div>

        <img
          src={currentCountry.flag}
          alt="Country flag"
          className="flag"
        />

        <input
          type="text"
          placeholder="Guess the country..."
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          disabled={answered}
        />

        {!answered && (
          <button onClick={checkGuess}>
            Submit Guess
          </button>
        )}

        {message && (
          <h2 className={message.includes("Correct") ? "correct" : "wrong"}>
            {message}
          </h2>
        )}

        {answered && (
          <button onClick={nextCountry}>
            Next Country →
          </button>
        )}
      </main>
    </div>
  );
}