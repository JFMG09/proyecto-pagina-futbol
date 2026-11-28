import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import AgregarEquipo from "./AgregarEquipo";

// Busca el equipo por id en todas las ligas
const buscarEquipo = (teamsByCategory, id) => {
  for (const key in teamsByCategory) {
    const team = teamsByCategory[key].find((t) => String(t.id) === id);
    if (team) return { team, categoryKey: key };
  }
  return null;
};

export default function EditarEquipo({ teamsByCategory, onUpdate }) {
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

  // Reutiliza el mismo formulario de "Agregar", pero con los datos ya llenos
  return (
    <AgregarEquipo
      key={team.id}
      equipo={{ ...team, category: categoryKey }}
      onSave={(datos) => onUpdate(team.id, datos)}
    />
  );
}