import { useState, useEffect } from "react";
import MatchesList from "../components/MatchesList";
import { fetchMatches } from "../api/api";

export default function MatchesPage() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchMatches(currentUser._id);
        setMatches(res.data || []);
      } catch {
        setError("Could not load matches. Make sure the backend is running.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="matches-page">
      <div className="matches-header">
        <h2 className="matches-title">Your Matches</h2>
        <p className="matches-subtitle">
          {matches.length > 0
            ? `${matches.length} connection${matches.length !== 1 ? "s" : ""} made`
            : "Start swiping to make connections"}
        </p>
      </div>

      {loading && (
        <div className="swipe-loader">
          <div className="loader-ring" />
          <p>Loading matches...</p>
        </div>
      )}

      {error && (
        <div className="swipe-error">
          <span>⚠️</span>
          <p>{error}</p>
        </div>
      )}

      {!loading && !error && <MatchesList matches={matches} />}
    </div>
  );
}
