import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { categories } from "../data/initialData";
import TeamItem from "./TeamItem";

// Página con TODOS los equipos de un país: /liga/:slug
export default function LigaDetalle({ teamsByCategory, onRequireLogin }) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const liga = categories.find((c) => c.slug === slug);

  // Al entrar, empezar desde arriba
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [slug]);

  if (!liga) {
    return (
      <section className="detalle">
        <h2>Liga no encontrada</h2>
        <button className="btn-volver" onClick={() => navigate("/")}>
          ⬅ Volver al inicio
        </button>
      </section>
    );
  }

  const equipos = teamsByCategory[liga.key] || [];

  return (
    <div className="liga-pagina">
      <button className="btn-volver" onClick={() => navigate("/")}>
        ⬅ Volver
      </button>

      {/* ===== Cabecera: bandera a su tamaño real sobre la misma bandera desenfocada ===== */}
      <header
        className="liga-hero"
        style={{ "--bandera": `url(${liga.img})` }}
      >
        <img
          className="liga-hero-bandera"
          src={liga.img}
          alt={`Bandera de ${liga.label}`}
        />
        <div className="liga-hero-textos">
          <span className="liga-hero-temporada">Temporada 2026-27</span>
          <h2>{liga.label}</h2>
          <span className="team-count">
            {equipos.length} {equipos.length === 1 ? "equipo" : "equipos"}
          </span>
        </div>
      </header>

      {/* ===== Todos los equipos ===== */}
      <main className="categories-grid">
        <div className="category-card">
          <ul className="team-list">
            {equipos.length === 0 && (
              <li className="empty-msg">No hay equipos registrados</li>
            )}
            {equipos.map((team) => (
              <TeamItem
                key={team.id}
                team={team}
                onRequireLogin={onRequireLogin}
              />
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}
