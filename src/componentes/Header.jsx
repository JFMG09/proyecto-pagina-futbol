
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import logo from "../assets/logo-world-football.webp";


export default function Header({
  onHome,
  onAgregarEquipo,
  onCerrarSesion,
  sesionIniciada,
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
        <img
          src={logo}
          alt="Logo World Football"
          className="brand-icon"
        />
      </div>

        <span className="brand-name">Zona Fútbol</span>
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
          onClick={onAgregarEquipo}
        >
          Agregar Equipo
        </button>

        <button
          className="btn btn-secondary"
          onClick={onHome}
        >
          Inicio
        </button>

      {sesionIniciada ? (
        <button
          className="btn btn-secondary"
          onClick={onCerrarSesion}
        >
          Cerrar Sesión
        </button>
      ) : (
        <button
          className="btn btn-secondary"
          onClick={() => navigate("/iniciar-sesion")}
        >
          Iniciar Sesión
        </button>
      )}

            </div>
          </header>
        );
      }
