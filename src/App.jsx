
import React, { useState, useRef, lazy, Suspense } from "react";
import {
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation
} from "react-router-dom";

import Header from "./componentes/Header";
import Welcome from "./componentes/Welcome";
import CategoryCard from "./componentes/CategoryCard";

// Estas páginas se descargan solo cuando se visitan (la portada carga más rápido)
const AgregarEquipo = lazy(() => import("./componentes/AgregarEquipo"));
const EquipoDetalle = lazy(() => import("./componentes/EquipoDetalle"));
const EditarEquipo = lazy(() => import("./componentes/EditarEquipo"));
const IniciarSesion = lazy(() => import("./componentes/IniciarSesion"));
const LigaDetalle = lazy(() => import("./componentes/LigaDetalle"));

import { initialData, categories } from "./data/initialData";

import "./index.css";
import fondo from "./assets/fondo.webp";
import fondoMovil from "./assets/fondo-movil.webp";

// Equipos que se ven por país en la página principal
const EQUIPOS_VISIBLES = 5;

export default function App() {
  const [teamsByCategory, setTeamsByCategory] = useState(initialData);

  // ===== Control de inicio de sesión =====
  const [sesionIniciada, setSesionIniciada] = useState(false);
  const [rutaPendiente, setRutaPendiente] = useState("/");

  // ===== Buscador =====
  const [busqueda, setBusqueda] = useState("");

  // ===== Navegación =====
  const navigate = useNavigate();
  const location = useLocation();

  // ===== Mensajes flotantes =====
  const [mensaje, setMensaje] = useState(null);
  const timerRef = useRef(null);

  const mostrarMensaje = (
    texto,
    tipo = "exito",
    titulo = "¡Operación exitosa!"
  ) => {
    clearTimeout(timerRef.current);

    setMensaje({ texto, tipo, titulo });

    timerRef.current = setTimeout(() => {
      setMensaje(null);
    }, 3000);
  };

  // ===== Normalizar texto =====
  const normalizar = (texto = "") =>
    texto
      .normalize("NFD")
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

  // ===== Solicitar acceso =====
  const solicitarAcceso = (ruta, state) => {
    if (sesionIniciada) {
      navigate(ruta, { state });
      return;
    }

    setRutaPendiente(ruta);
    navigate("/iniciar-sesion");
  };

  // ===== Completar inicio de sesión =====
  const completarInicioSesion = () => {
    setSesionIniciada(true);

    mostrarMensaje(
      "Has iniciado sesión correctamente.",
      "sesion",
      "¡Bienvenido a Mi Liga Fútbol!"
    );

    const destino = rutaPendiente;

    setRutaPendiente("/");

    navigate(destino);
  };

  // ===== Cerrar sesión =====
  const cerrarSesion = () => {
    setSesionIniciada(false);
    setRutaPendiente("/");
    setBusqueda("");

    mostrarMensaje(
      "Has cerrado sesión correctamente.",
      "sesion",
      "¡Hasta pronto!"
    );

    navigate("/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ===== Proteger rutas directas =====
  const rutaProtegida = (componente) => {
    if (!sesionIniciada) {
      return (
        <Navigate
          to="/iniciar-sesion"
          state={{ desde: location.pathname }}
          replace
        />
      );
    }

    return componente;
  };

  // ===== Agregar equipo =====
  const handleAddTeam = ({ category, ...datos }) => {
    const newTeam = {
      id: Date.now(),
      ...datos
    };

    setTeamsByCategory((prev) => ({
      ...prev,
      [category]: [...(prev[category] || []), newTeam]
    }));

    mostrarMensaje(
      `➕ "${datos.name}" fue agregado exitosamente`,
      "exito",
      "¡Equipo agregado!"
    );

    navigate("/");
  };

  // ===== Editar equipo =====
  const handleUpdateTeam = (id, { category, ...datos }) => {
    const actualizado = {
      id,
      ...datos
    };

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

    mostrarMensaje(
      `✏️ "${datos.name}" fue editado exitosamente`,
      "exito",
      "¡Equipo actualizado!"
    );

    navigate(`/equipo/${id}`);
  };

  // ===== Eliminar equipo =====
  const handleDeleteTeam = (id) => {
    if (!window.confirm("¿Eliminar este equipo?")) return;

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
      "borrado",
      "¡Equipo eliminado!"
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
        // El CSS elige la imagen: la versión recortada en móvil, la completa en el resto
        "--fondo": `url(${fondo})`,
        "--fondo-movil": `url(${fondoMovil})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
        minHeight: "100vh"
      }}
    >
      {/* ===== Encabezado ===== */}
      <Header
        onHome={handleHome}
        onAgregarEquipo={() => solicitarAcceso("/agregar")}
        onCerrarSesion={cerrarSesion}
        sesionIniciada={sesionIniciada}
        busqueda={busqueda}
        onBuscar={setBusqueda}
        totalPaises={totalPaises}
        totalEquipos={totalEquipos}
      />

      {/* ===== Rutas ===== */}
      <Suspense fallback={null}>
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

                  if (
                    busqueda.trim() &&
                    equiposFiltrados.length === 0
                  ) {
                    return null;
                  }

                  return (
                    <CategoryCard
                      key={cat.key}
                      category={cat}
                      teams={equiposFiltrados}
                      onRequireLogin={solicitarAcceso}
                      // Al buscar se muestran todos los resultados
                      limite={busqueda.trim() ? undefined : EQUIPOS_VISIBLES}
                      onVerTodos={() => navigate(`/liga/${cat.slug}`)}
                    />
                  );
                })}
              </main>
            </>
          }
        />

        {/* Todos los equipos de un país */}
        <Route
          path="/liga/:slug"
          element={
            <LigaDetalle
              teamsByCategory={teamsByCategory}
              onRequireLogin={solicitarAcceso}
            />
          }
        />

        {/* Agregar equipo */}
        <Route
          path="/agregar"
          element={rutaProtegida(
            <AgregarEquipo onSave={handleAddTeam} />
          )}
        />

        {/* Información del equipo */}
        <Route
          path="/equipo/:id"
          element={rutaProtegida(
            <EquipoDetalle
              teamsByCategory={teamsByCategory}
              onDelete={handleDeleteTeam}
            />
          )}
        />

        {/* Editar equipo */}
        <Route
          path="/equipo/:id/editar"
          element={rutaProtegida(
            <EditarEquipo
              teamsByCategory={teamsByCategory}
              onUpdate={handleUpdateTeam}
            />
          )}
        />

        {/* Iniciar sesión */}
        <Route
          path="/iniciar-sesion"
          element={
            sesionIniciada ? (
              <Navigate to="/" replace />
            ) : (
              <IniciarSesion
                onLogin={completarInicioSesion}
              />
            )
          }
        />

      </Routes>
      </Suspense>

      {/* ===== Notificación flotante ===== */}
      {mensaje && (
        <div className={`toast toast-${mensaje.tipo}`}>
          <div className="toast-contenido">

            <div className="toast-icono">
              {mensaje.tipo === "borrado"
                ? "🗑️"
                : mensaje.tipo === "sesion"
                ? "⚽"
                : "🏆"}
            </div>

            <div className="toast-textos">
              <div className="toast-titulo">
                {mensaje.titulo}
              </div>

              <div className="toast-descripcion">
                {mensaje.texto}
              </div>
            </div>

            <button
              className="toast-cerrar"
              type="button"
              onClick={() => {
                clearTimeout(timerRef.current);
                setMensaje(null);
              }}
            >
              ×
            </button>

          </div>

          <div className="toast-progreso">
            <div className="toast-progreso-linea"></div>
          </div>
        </div>
      )}

    </div>
  );
}
