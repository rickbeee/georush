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

import newZealand from "./assets/flags/new-zealand.png";
import fiji from "./assets/flags/fiji.png";
import papuaNewGuinea from "./assets/flags/papua-new-guinea.png";
import samoa from "./assets/flags/samoa.png";

import unitedKingdom from "./assets/flags/united-kingdom.png";
import ireland from "./assets/flags/ireland.png";
import spain from "./assets/flags/spain.png";
import portugal from "./assets/flags/portugal.png";
import belgium from "./assets/flags/belgium.png";
import netherlands from "./assets/flags/netherlands.png";
import switzerland from "./assets/flags/switzerland.png";
import austria from "./assets/flags/austria.png";
import poland from "./assets/flags/poland.png";
import greece from "./assets/flags/greece.png";
import norway from "./assets/flags/norway.png";
import sweden from "./assets/flags/sweden.png";
import finland from "./assets/flags/finland.png";
import denmark from "./assets/flags/denmark.png";

import china from "./assets/flags/china.png";
import india from "./assets/flags/india.png";
import thailand from "./assets/flags/thailand.png";
import vietnam from "./assets/flags/vietnam.png";
import malaysia from "./assets/flags/malaysia.png";
import singapore from "./assets/flags/singapore.png";
import indonesia from "./assets/flags/indonesia.png";
import philippines from "./assets/flags/philippines.png";

import unitedStates from "./assets/flags/united-states.png";
import cuba from "./assets/flags/cuba.png";
import jamaica from "./assets/flags/jamaica.png";
import costaRica from "./assets/flags/costa-rica.png";

import argentina from "./assets/flags/argentina.png";
import chile from "./assets/flags/chile.png";
import peru from "./assets/flags/peru.png";
import colombia from "./assets/flags/colombia.png";
import uruguay from "./assets/flags/uruguay.png";
import paraguay from "./assets/flags/paraguay.png";
import ecuador from "./assets/flags/ecuador.png";

import egypt from "./assets/flags/egypt.png";
import morocco from "./assets/flags/morocco.png";
import nigeria from "./assets/flags/nigeria.png";
import kenya from "./assets/flags/kenya.png";
import ghana from "./assets/flags/ghana.png";
import ethiopia from "./assets/flags/ethiopia.png";
import algeria from "./assets/flags/algeria.png";
import tunisia from "./assets/flags/tunisia.png";
import tanzania from "./assets/flags/tanzania.png";

const countries = [
  { name: "Australia", flag: australia },
  { name: "New Zealand", flag: newZealand },
  { name: "Fiji", flag: fiji },
  { name: "Papua New Guinea", flag: papuaNewGuinea },
  { name: "Samoa", flag: samoa },

  { name: "United Kingdom", flag: unitedKingdom },
  { name: "Ireland", flag: ireland },
  { name: "France", flag: france },
  { name: "Germany", flag: germany },
  { name: "Italy", flag: italy },
  { name: "Spain", flag: spain },
  { name: "Portugal", flag: portugal },
  { name: "Belgium", flag: belgium },
  { name: "Netherlands", flag: netherlands },
  { name: "Switzerland", flag: switzerland },
  { name: "Austria", flag: austria },
  { name: "Poland", flag: poland },
  { name: "Greece", flag: greece },
  { name: "Norway", flag: norway },
  { name: "Sweden", flag: sweden },
  { name: "Finland", flag: finland },
  { name: "Denmark", flag: denmark },

  { name: "Japan", flag: japan },
  { name: "China", flag: china },
  { name: "South Korea", flag: southKorea },
  { name: "India", flag: india },
  { name: "Thailand", flag: thailand },
  { name: "Vietnam", flag: vietnam },
  { name: "Malaysia", flag: malaysia },
  { name: "Singapore", flag: singapore },
  { name: "Indonesia", flag: indonesia },
  { name: "Philippines", flag: philippines },

  { name: "Canada", flag: canada },
  { name: "United States", flag: unitedStates },
  { name: "Mexico", flag: mexico },
  { name: "Cuba", flag: cuba },
  { name: "Jamaica", flag: jamaica },
  { name: "Costa Rica", flag: costaRica },

  { name: "Brazil", flag: brazil },
  { name: "Argentina", flag: argentina },
  { name: "Chile", flag: chile },
  { name: "Peru", flag: peru },
  { name: "Colombia", flag: colombia },
  { name: "Uruguay", flag: uruguay },
  { name: "Paraguay", flag: paraguay },
  { name: "Ecuador", flag: ecuador },

  { name: "South Africa", flag: southAfrica },
  { name: "Egypt", flag: egypt },
  { name: "Morocco", flag: morocco },
  { name: "Nigeria", flag: nigeria },
  { name: "Kenya", flag: kenya },
  { name: "Ghana", flag: ghana },
  { name: "Ethiopia", flag: ethiopia },
  { name: "Algeria", flag: algeria },
  { name: "Tunisia", flag: tunisia },
  { name: "Tanzania", flag: tanzania }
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
    if (guess.trim().toLowerCase() === currentCountry.name.toLowerCase()) {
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

        <img src={currentCountry.flag} alt="Country flag" className="flag" />

        <input
          type="text"
          placeholder="Guess the country..."
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          disabled={answered}
        />

        {!answered && <button onClick={checkGuess}>Submit Guess</button>}

        {message && (
          <h2 className={message.includes("Correct") ? "correct" : "wrong"}>
            {message}
          </h2>
        )}

        {answered && <button onClick={nextCountry}>Next Country →</button>}
      </main>
    </div>
  );
}