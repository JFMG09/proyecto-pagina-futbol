
import React, { useState, useRef } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

import Header from "./componentes/Header";
import Welcome from "./componentes/Welcome";
import CategoryCard from "./componentes/CategoryCard";
import AgregarEquipo from "./componentes/AgregarEquipo";
import EquipoDetalle from "./componentes/EquipoDetalle";
import EditarEquipo from "./componentes/EditarEquipo";

import { initialData, categories } from "./data/initialData";

import "./index.css";
import fondo from "./assets/fondo.png";

export default function App() {
  const [teamsByCategory, setTeamsByCategory] = useState(initialData);

  // ===== Buscador =====
  const [busqueda, setBusqueda] = useState("");

  // Quita tildes y mayúsculas para comparar
  const normalizar = (texto = "") =>
    texto.normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();

  // ===== Filtrar equipos, ciudades y países =====
  const filtrar = (teams, cat) => {
    const texto = normalizar(busqueda.trim());

    if (!texto) return teams;

    const buscarEquipo = teams.filter((t) =>
      normalizar(`${t.name} ${t.city}`).includes(texto)
    );

    const buscarPais = normalizar(cat.label).includes(texto);

    if (buscarPais) {
      return teams;
    }

    return buscarEquipo;
  };

  const navigate = useNavigate();

  // ===== Mensaje de éxito =====
  const [mensaje, setMensaje] = useState(null);
  const timerRef = useRef(null);

  const mostrarMensaje = (texto, tipo = "exito") => {
    clearTimeout(timerRef.current);
    setMensaje({ texto, tipo });
    timerRef.current = setTimeout(() => setMensaje(null), 3000);
  };

  // ===== Agregar equipo =====
  const handleAddTeam = ({ category, ...datos }) => {
    const newTeam = { id: Date.now(), ...datos };

    setTeamsByCategory((prev) => ({
      ...prev,
      [category]: [...prev[category], newTeam],
    }));

    mostrarMensaje(`➕ "${datos.name}" fue agregado exitosamente`, "exito");
    navigate("/");
  };

  // ===== Editar equipo =====
  const handleUpdateTeam = (id, { category, ...datos }) => {
    const actualizado = { id, ...datos };

    setTeamsByCategory((prev) => {
      const updated = {};

      for (const key in prev) {
        const estabaAqui = prev[key].some((t) => t.id === id);

        if (key === category && estabaAqui) {
          updated[key] = prev[key].map((t) =>
            t.id === id ? actualizado : t
          );
        } else if (key === category) {
          updated[key] = [...prev[key], actualizado];
        } else {
          updated[key] = prev[key].filter((t) => t.id !== id);
        }
      }

      return updated;
    });

    mostrarMensaje(`✏️ "${datos.name}" fue editado exitosamente`, "exito");
    navigate(`/equipo/${id}`);
  };

  // ===== Eliminar equipo =====
  const handleDeleteTeam = (id) => {
    if (!confirm("¿Eliminar este equipo?")) return;

    const equipo = Object.values(teamsByCategory)
      .flat()
      .find((t) => t.id === id);

    setTeamsByCategory((prev) => {
      const updated = {};

      for (const key in prev) {
        updated[key] = prev[key].filter((t) => t.id !== id);
      }

      return updated;
    });

    mostrarMensaje(
      `🗑️ "${equipo?.name ?? "Equipo"}" fue eliminado exitosamente`,
      "borrado"
    );

    navigate("/");
  };

  // ===== Home =====
  const handleHome = () => {
    navigate("/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ===== Contadores generales =====
  const totalPaises = categories.length;

  const totalEquipos = Object.values(teamsByCategory).reduce(
    (total, equipos) => total + equipos.length,
    0
  );

  return (
    <div
      className="app"
      style={{
        backgroundImage: `url(${fondo})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
        minHeight: "100vh",
      }}
    >
      <Header
        onHome={handleHome}
        busqueda={busqueda}
        onBuscar={setBusqueda}
        totalPaises={totalPaises}
        totalEquipos={totalEquipos}
      />

      <Routes>
        {/* Página principal */}
        <Route
          path="/"
          element={
            <>
              <Welcome />

              <main
                className={`categories-grid ${
                  busqueda.trim() ? "busqueda-activa" : ""
                }`}
              >
                {categories.map((cat) => {
                  const equiposFiltrados = filtrar(
                    teamsByCategory[cat.key] || [],
                    cat
                  );

                  // Ocultar tarjetas sin resultados
                  if (busqueda.trim() && equiposFiltrados.length === 0) {
                    return null;
                  }

                  return (
                    <CategoryCard
                      key={cat.key}
                      category={cat}
                      teams={equiposFiltrados}
                    />
                  );
                })}
              </main>
            </>
          }
        />

        {/* Agregar equipo */}
        <Route
          path="/agregar"
          element={<AgregarEquipo onSave={handleAddTeam} />}
        />

        {/* Información del equipo */}
        <Route
          path="/equipo/:id"
          element={
            <EquipoDetalle
              teamsByCategory={teamsByCategory}
              onDelete={handleDeleteTeam}
            />
          }
        />

        {/* Editar equipo */}
        <Route
          path="/equipo/:id/editar"
          element={
            <EditarEquipo
              teamsByCategory={teamsByCategory}
              onUpdate={handleUpdateTeam}
            />
          }
        />
      </Routes>

      {/* Mensaje de éxito */}
      {mensaje && (
        <div className={`toast toast-${mensaje.tipo}`}>
          {mensaje.texto}
        </div>
      )}
    </div>
  );
}
