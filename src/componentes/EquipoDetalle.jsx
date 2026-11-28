import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { categories } from "../data/initialData";
import Escudo from "./Escudo";

// Busca el equipo por id en todas las ligas
const buscarEquipo = (teamsByCategory, id) => {
  for (const key in teamsByCategory) {
    const team = teamsByCategory[key].find((t) => String(t.id) === id);
    if (team) return { team, categoryKey: key };
  }
  return null;
};

export default function EquipoDetalle({ teamsByCategory, onDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const encontrado = buscarEquipo(teamsByCategory, id);

  if (!encontrado) {
    return (
      <section className="detalle">
        <h2>Equipo no encontrado</h2>
        <button className="btn-volver" onClick={() => navigate("/")}>
          ⬅ Volver al inicio
        </button>
      </section>
    );
  }

  const { team, categoryKey } = encontrado;
  const liga = categories.find((c) => c.key === categoryKey);
  const leyendas = team.leyendas ?? [];
  const titulos = team.titulos ?? [];

  return (
    <section className="detalle">
      <button className="btn-volver" onClick={() => navigate("/")}>
        ⬅ Volver
      </button>

      <div className="detalle-header">
        <span className="detalle-liga">
          {liga?.flag} {liga?.label}
        </span>
        <Escudo
          key={team.escudo}
          src={team.escudo}
          nombre={team.name}
          className="escudo-grande"
        />
        <h2>{team.name}</h2>
        <p className="detalle-ciudad">📍 {team.city || "Sin ciudad"}</p>
      </div>

      <div className="detalle-bloque">
        <h3>👔 Presidente</h3>
        {team.presidente ? (
          <p>{team.presidente}</p>
        ) : (
          <p className="sin-info">Sin información</p>
        )}
      </div>

      <div className="detalle-bloque">
        <h3>⭐ Jugadores leyenda</h3>
        {leyendas.length > 0 ? (
          <div className="chips">
            {leyendas.map((l, i) => (
              <span key={i} className="chip">{l}</span>
            ))}
          </div>
        ) : (
          <p className="sin-info">Sin información</p>
        )}
      </div>

      <div className="detalle-bloque">
        <h3>🏆 Títulos</h3>
        {titulos.length > 0 ? (
          <div className="chips">
            {titulos.map((t, i) => (
              <span key={i} className="chip chip-titulo">{t}</span>
            ))}
          </div>
        ) : (
          <p className="sin-info">Sin información</p>
        )}
      </div>

      <div className="detalle-acciones">
        <button onClick={() => navigate(`/equipo/${team.id}/editar`)}>
          ✏️ Editar
        </button>
        <button className="btn-eliminar" onClick={() => onDelete(team.id)}>
          🗑️ Eliminar
        </button>
      </div>
    </section>
  );
}