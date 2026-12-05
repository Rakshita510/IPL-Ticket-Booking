import { useEffect, useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MatchCard from "./components/MatchCard";
import { supabase } from "./supabase";

function App() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchMatches() {
      const { data, error } = await supabase
        .from("matches")
        .select("*")
        .order("id");

      if (error) {
        setError(error.message);
      } else {
        setMatches(data);
        setError("");
      }

      setLoading(false);
    }

    fetchMatches();

    // Realtime subscription
    const channel = supabase
      .channel("matches-changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "matches"
        },
        () => {
          fetchMatches();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <div>
      <Navbar />
      <Hero />

      <h2>Upcoming Matches</h2>

      {loading && <p>Loading matches...</p>}

      {error && <p>Error: {error}</p>}

      <div className="match-grid">
        {matches.map((match) => (
          <MatchCard
            key={match.id}
            matchId={match.id}
            team1={match.team1}
            team2={match.team2}
            date={match.match_date}
            venue={match.venue}
            availableSeats={match.available_seats}
          />
        ))}
      </div>
    </div>
  );
}

export default App;