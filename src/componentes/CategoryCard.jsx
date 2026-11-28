import React from "react";
import TeamItem from "./TeamItem";

export default function CategoryCard({
  category,
  teams,
  onRequireLogin
}) {
    return (
    <div className="category-card">
      {/* ===== Portada con la bandera ===== */}
      <div className="category-banner">
        <img
          src={category.img}
          alt={`Bandera de ${category.label}`}
          loading="lazy"
          decoding="async"
        />
      </div>

      {/* ===== Nombre del país + cantidad de equipos ===== */}
      <div className="category-header">
        <h2>{category.label}</h2>
        <span className="team-count">
          {teams.length} {teams.length === 1 ? "equipo" : "equipos"}
        </span>
      </div>

      {/* ===== Lista de equipos ===== */}
      <ul className="team-list">
        {teams.length === 0 && (
          <li className="empty-msg">No hay equipos registrados</li>
        )}
        {teams.map((team) => (
<TeamItem
  key={team.id}
  team={team}
  onRequireLogin={onRequireLogin}
/>
        ))}
      </ul>
    </div>
  );
}