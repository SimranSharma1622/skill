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

export default function SwipeCard({ user }) {
  const [c1, c2] = getSkillColor(user?.skill);
  const initials = user?.name
    ?.split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="swipe-card">
      <div
        className="card-avatar"
        style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
      >
        <span className="card-initials">{initials}</span>
      </div>
      <div className="card-body">
        <h2 className="card-name">{user?.name}</h2>
        <div
          className="card-skill-badge"
          style={{ background: `linear-gradient(90deg, ${c1}33, ${c2}33)`, border: `1px solid ${c1}66` }}
        >
          <span className="skill-dot" style={{ background: c1 }} />
          <span className="skill-text" style={{ color: c1 }}>{user?.skill || "No Skill Listed"}</span>
        </div>
        {user?.bio && <p className="card-bio">{user.bio}</p>}
      </div>
      <div className="card-hint">
        <span className="hint-left">✕ Pass</span>
        <span className="hint-right">Like ♥</span>
      </div>
    </div>
  );
}
