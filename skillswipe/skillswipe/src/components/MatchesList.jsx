
const SKILL_COLORS = {
  default: ["#6366f1", "#8b5cf6"],
  react: ["#06b6d4", "#3b82f6"],
  python: ["#facc15", "#f97316"],
  design: ["#ec4899", "#f43f5e"],
  node: ["#22c55e", "#16a34a"],
  ml: ["#a855f7", "#7c3aed"],
};

function getSkillColor(skill = "") {
  const key = Object.keys(SKILL_COLORS).find((k) =>
    skill.toLowerCase().includes(k)
  );
  return SKILL_COLORS[key] || SKILL_COLORS.default;
}

export default function MatchesList({ matches }) {
  if (!matches || matches.length === 0) {
    return (
      <div className="empty-matches">
        <div className="empty-icon">🔍</div>
        <h3>No matches yet</h3>
        <p>Keep swiping to find your skill partners!</p>
      </div>
    );
  }

  return (
    <div className="matches-grid">
      {matches.map((match, i) => {
        const [c1, c2] = getSkillColor(match?.skill);
        const initials = match?.name
          ?.split(" ")
          .map((w) => w[0])
          .join("")
          .toUpperCase()
          .slice(0, 2) || "?";

        return (
          <div
            key={match._id || match.userId || i}
            className="match-card"
            style={{ animationDelay: `${i * 0.07}s` }}
          >
            <div
              className="match-avatar"
              style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
            >
              {initials}
            </div>
            <div className="match-info">
              <h3 className="match-name">{match?.name || match?.userId || "Unknown"}</h3>
              <div
                className="match-skill"
                style={{ color: c1 }}
              >
                <span className="skill-dot" style={{ background: c1 }} />
                {match?.skill || "Skill not listed"}
              </div>
            </div>
            <div className="match-badge">✓ Matched</div>
          </div>
        );
      })}
    </div>
  );
}
