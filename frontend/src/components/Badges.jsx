// src/components/Badges.jsx
import React from "react";

const Badges = ({ user = {} }) => {
  const badges = [];
  if (user.reputation > 50) badges.push("🌊 Trusted Reporter");
  if (user.reportsCount > 10) badges.push("📍 Frequent Reporter");

  return (
    <div className="p-2 bg-blue-100 rounded">
      <h3 className="font-bold">Your Badges</h3>
      <ul aria-label="user badges">
        {badges.length > 0 ? (
          badges.map((b, i) => <li key={i}>{b}</li>)
        ) : (
          <li>No badges yet</li>
        )}
      </ul>
    </div>
  );
};

export default Badges;

