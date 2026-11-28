import React from "react";
import { useNavigate } from "react-router-dom";

export default function TeamItem({ team }) {
  const navigate = useNavigate();

  const abrir = () => navigate(`/equipo/${team.id}`);

  return (
    <li
      className="team-item team-link"
      onClick={abrir}
      onKeyDown={(e) => e.key === "Enter" && abrir()}
      role="button"
      tabIndex={0}
      title="Ver información del equipo"
    >
      <div className="team-info">
        <span className="team-name">{team.name}</span>
        <span className="team-city">{team.city}</span>
      </div>
      <span className="team-arrow">›</span>
    </li>
  );
}