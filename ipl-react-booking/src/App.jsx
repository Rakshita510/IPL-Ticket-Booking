
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MatchCard from "./components/MatchCard";

function App() {
  const matches = [
    {
      team1: "RCB",
      team2: "CSK",
      date: "10 April 2026",
      venue: "Bangalore"
    },
    {
      team1: "MI",
      team2: "KKR",
      date: "12 April 2026",
      venue: "Mumbai"
    },
    {
      team1: "RCB",
      team2: "MI",
      date: "15 April 2026",
      venue: "Bangalore"
    }
  ];

  return (
    <div>
      <Navbar />
      <Hero />

      <h2>Upcoming Matches</h2>

      <div className="match-grid">
        {matches.map((match, index) => (
          <MatchCard
            key={index}
            team1={match.team1}
            team2={match.team2}
            date={match.date}
            venue={match.venue}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
