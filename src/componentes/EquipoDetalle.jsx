import React from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { categories } from "../data/initialData";
import Escudo from "./Escudo";

const COLOR_POR_DEFECTO = "#16a34a";
const COLOR_POR_DEFECTO_2 = "#22c55e";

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
  const location = useLocation();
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

  // Colores del club (si no tiene, se usa el verde de siempre)
  const [color1, color2] = team.colores ?? [COLOR_POR_DEFECTO, COLOR_POR_DEFECTO_2];
  const coloresClub = { "--c1": color1, "--c2": color2 };

  // "Volver" regresa a la página desde la que se abrió el equipo
  // (portada o página del país); si no se sabe, a la página de su país
  const volverA = location.state?.desde ?? (liga ? `/liga/${liga.slug}` : "/");

  return (
    <section className="detalle" style={coloresClub}>
      <button className="btn-volver" onClick={() => navigate(volverA)}>
        ⬅ Volver
      </button>

      <div className="detalle-header">
        <span className="detalle-liga">{liga?.label}</span>
        <div className="escudo-halo">
          <Escudo
            key={team.escudo}
            src={team.escudo}
            nombre={team.name}
            className="escudo-grande"
          />
        </div>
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