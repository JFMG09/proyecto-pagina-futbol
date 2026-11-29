import React from "react";
import TeamItem from "./TeamItem";

// limite: cuántos equipos mostrar (sin límite si no se pasa)
// onVerTodos: se llama al pulsar "Ver todos" cuando hay más equipos que el límite
export default function CategoryCard({
  category,
  teams,
  onRequireLogin,
  limite,
  onVerTodos
}) {
  const visibles = limite ? teams.slice(0, limite) : teams;
  const hayMas = Boolean(limite) && teams.length > limite;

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
        {visibles.map((team) => (
          <TeamItem
            key={team.id}
            team={team}
            onRequireLogin={onRequireLogin}
          />
        ))}
      </ul>

      {/* ===== Enlace a la página con todos los equipos del país ===== */}
      {hayMas && (
        <button type="button" className="ver-todos" onClick={onVerTodos}>
          Ver los {teams.length} equipos de {category.label} →
        </button>
      )}
    </div>
  );
}
