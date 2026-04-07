import { useState, useEffect, useRef } from "react";
import TinderCard from "react-tinder-card";
import SwipeCard from "../components/SwipeCard";
import { fetchUsers, likeUser } from "../api/api";

export default function SwipePage() {
  const [users, setUsers] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastSwipe, setLastSwipe] = useState(null);
  const [matchPopup, setMatchPopup] = useState(false);
  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");

  const childRefs = useRef([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchUsers();
        const all = res.data || [];
        // Filter out the logged-in user
        const others = all.filter((u) => u._id !== currentUser._id);
        setUsers(others);
        // Initialize refs
        childRefs.current = Array(others.length).fill(0).map((i) => ({ swipe: () => {} }));
        setCurrentIndex(others.length - 1);
      } catch (err) {
        console.error("Fetch error:", err);
        setError("Could not load users. Make sure the backend is running.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const onSwipe = async (direction, user, index) => {
    console.log("Swiped", direction, "on", user.name);
    setLastSwipe({ direction, name: user.name });

    if (direction === "right") {
      try {
        const res = await likeUser(currentUser._id, user._id, user.skill);
        console.log("Like response:", res.data);
        if (res.data?.match) {
          setMatchPopup(true);
          setTimeout(() => setMatchPopup(false), 3000);
        }
      } catch (err) {
        console.error("Like API error:", err);
      }
    }
    setCurrentIndex(index - 1);
  };

  const swipe = async (dir) => {
    if (currentIndex >= 0 && currentIndex < users.length) {
      await childRefs.current[currentIndex].swipe(dir);
    }
  };

  const isDone = !loading && currentIndex < 0;

  return (
    <div className="swipe-page">
      {matchPopup && (
        <div className="match-popup">
          <div className="match-popup-inner">
            <div className="match-emoji">🎉</div>
            <h2>It's a Match!</h2>
            <p>You both want to collaborate!</p>
          </div>
        </div>
      )}

      <div className="swipe-header">
        <h2 className="swipe-title">Discover</h2>
        <p className="swipe-subtitle">
          {!loading && currentIndex >= 0
            ? `${currentIndex + 1} more profiles`
            : ""}
        </p>
      </div>

      <div className="swipe-area">
        {loading && (
          <div className="swipe-loader">
            <div className="loader-ring" />
            <p>Loading profiles...</p>
          </div>
        )}

        {error && (
          <div className="swipe-error">
            <span>⚠️</span>
            <p>{error}</p>
          </div>
        )}

        {isDone && (
          <div className="swipe-done">
            <div className="done-icon">✨</div>
            <h3>You've seen everyone!</h3>
            <p>Check your matches or come back later.</p>
          </div>
        )}

        {!loading && !error && (
          <div className="cards-stack">
            {users.map((user, i) => (
              <TinderCard
                ref={(el) => (childRefs.current[i] = el)}
                key={user._id || i}
                onSwipe={(dir) => onSwipe(dir, user, i)}
                preventSwipe={["up", "down"]}
                className="tinder-card-wrapper"
              >
                <SwipeCard user={user} />
              </TinderCard>
            ))}
          </div>
        )}
      </div>

      {lastSwipe && (
        <div className={`swipe-toast ${lastSwipe.direction === "right" ? "toast-like" : "toast-pass"}`}>
          {lastSwipe.direction === "right" ? `❤️ Liked ${lastSwipe.name}` : `✕ Passed ${lastSwipe.name}`}
        </div>
      )}

      <div className="swipe-actions">
        <button 
          className="action-btn btn-pass" 
          title="Pass"
          onClick={() => swipe("left")}
          disabled={currentIndex < 0}
        >
          ✕
        </button>
        <button 
          className="action-btn btn-like" 
          title="Like"
          onClick={() => swipe("right")}
          disabled={currentIndex < 0}
        >
          ♥
        </button>
      </div>
    </div>
  );
}
