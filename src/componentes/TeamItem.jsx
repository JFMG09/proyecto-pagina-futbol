import React from "react";
import { useLocation } from "react-router-dom";
import Escudo from "./Escudo";

export default function TeamItem({ team, onRequireLogin }) {
  const location = useLocation();

  // Se guarda desde qué página se abrió para que "Volver" regrese ahí
  const abrir = () => {
    onRequireLogin(`/equipo/${team.id}`, { desde: location.pathname });
  };

  return (
    <li
      className="team-item team-link"
      onClick={abrir}
      onKeyDown={(e) => e.key === "Enter" && abrir()}
      role="button"
      tabIndex={0}
      title="Inicia sesión para ver la información del equipo"
    >
      <div className="team-info">
        <Escudo key={team.escudo} src={team.escudo} nombre={team.name} />

        <div className="team-texts">
          <span className="team-name">{team.name}</span>
          <span className="team-city">{team.city}</span>
        </div>
      </div>

      <span className="team-arrow">›</span>
    </li>
  );
}
