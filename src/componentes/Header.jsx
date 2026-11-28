
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Header({
  onHome,
  busqueda,
  onBuscar,
  totalPaises,
  totalEquipos
}) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleBuscar = (e) => {
    onBuscar(e.target.value);

    if (location.pathname !== "/") navigate("/");
  };

  return (
    <header className="header">
      <div className="header-brand">
        <div className="logo">
          <div className="logo" style={{ fontSize: 32 }}>⚽</div>
        </div>

        <span className="brand-name">Mi Liga Fútbol</span>
      </div>

      {/* Contadores generales */}
      <div className="header-stats">
        <div className="stat-item">
          <span className="stat-number">{totalPaises}</span>
          <span className="stat-label">Países</span>
        </div>

        <div className="stat-divider"></div>

        <div className="stat-item">
          <span className="stat-number">{totalEquipos}</span>
          <span className="stat-label">Equipos</span>
        </div>
      </div>

      <div className="header-actions">
        <input
          type="search"
          className="buscador"
          placeholder="🔍 Buscar equipo, ciudad o país..."
          value={busqueda}
          onChange={handleBuscar}
        />

        <button
          className="btn btn-primary"
          onClick={() => navigate("/agregar")}
        >
          Agregar Equipo
        </button>

        <button
          className="btn btn-secondary"
          onClick={onHome}
        >
          Inicio
        </button>
      </div>
    </header>
  );
}
