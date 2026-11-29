import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { categories } from "../data/initialData";
import Escudo from "./Escudo";

const cardStyle = {
  width: "100%",
  maxWidth: 520,
  margin: "0 auto",
  padding: 28,
  background: "rgba(10, 20, 15, .82)",
  backdropFilter: "blur(8px)",
  border: "1px solid rgba(255,255,255,.12)",
  borderRadius: 16,
  boxShadow: "0 10px 30px rgba(0,0,0,.4)",
  textAlign: "left",
};

const inputStyle = {
  width: "100%",
  padding: "10px 14px",
  borderRadius: 10,
  border: "1px solid rgba(255,255,255,.2)",
  background: "rgba(255,255,255,.08)",
  color: "#fff",
  font: "inherit",
};

const textareaStyle = { ...inputStyle, minHeight: 90, resize: "vertical" };

const labelStyle = {
  display: "flex",
  flexDirection: "column",
  gap: 6,
  fontWeight: 600,
};

const colorStyle = {
  width: 44,
  height: 32,
  padding: 2,
  border: "1px solid rgba(255,255,255,.2)",
  borderRadius: 8,
  background: "transparent",
  cursor: "pointer",
};

const ayudaStyle ={ fontSize: ".8rem", fontWeight: 400, opacity: .65 };

const seccionStyle = {
  fontSize: "1.2rem",
  marginTop: 12,
  paddingTop: 16,
  borderTop: "1px solid rgba(255,255,255,.12)",
};

// Convierte "Raúl, Casillas" o una por línea en ["Raúl", "Casillas"]
const aLista = (texto) =>
  texto.split(/[\n,]/).map((s) => s.trim()).filter(Boolean);

// Si recibe "equipo", el formulario sirve para EDITAR; si no, para AGREGAR
export default function AgregarEquipo({ onSave, equipo }) {
  const navigate = useNavigate();
  const editando = Boolean(equipo);

  // Datos básicos
  const [name, setName] = useState(equipo?.name ?? "");
  const [category, setCategory] = useState(equipo?.category ?? categories[0].key);
  const [city, setCity] = useState(equipo?.city ?? "");
  const [escudo, setEscudo] = useState(equipo?.escudo ?? "");
  const [color1, setColor1] = useState(equipo?.colores?.[0] ?? "#16a34a");
  const [color2, setColor2] = useState(equipo?.colores?.[1] ?? "#22c55e");

  // Información del club
  const [presidente, setPresidente] = useState(equipo?.presidente ?? "");
  const [leyendas, setLeyendas] = useState((equipo?.leyendas ?? []).join("\n"));
  const [titulos, setTitulos] = useState((equipo?.titulos ?? []).join("\n"));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    onSave({
      name: name.trim(),
      category,
      city: city.trim(),
      escudo: escudo.trim(),
      colores: [color1, color2],
      presidente: presidente.trim(),
      leyendas: aLista(leyendas),
      titulos: aLista(titulos),
    });
  };

  const cancelar = () =>
    navigate(editando ? `/equipo/${equipo.id}` : "/");

  return (
    <section style={cardStyle}>
      <h2 style={{ fontSize: "1.6rem", marginBottom: 20, textAlign: "center" }}>
        {editando ? "✏️ Editar Equipo" : "➕ Agregar Equipo"}
      </h2>

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 16 }}>
        {/* ===== Datos básicos ===== */}
        <label style={labelStyle}>
          Nombre del equipo
          <input
            style={inputStyle}
            placeholder="Ej: Sevilla FC"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            autoFocus
          />
        </label>

        <label style={labelStyle}>
          Liga
          <select
            style={inputStyle}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((c) => (
              <option key={c.key} value={c.key} style={{ color: "#000" }}>
                {c.label}
              </option>
            ))}
          </select>
        </label>

        <label style={labelStyle}>
          Ciudad
          <input
            style={inputStyle}
            placeholder="Ej: Sevilla"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </label>

        <label style={labelStyle}>
          Escudo del club
          <span style={ayudaStyle}>Pega el enlace (URL) de la imagen del escudo</span>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Escudo key={escudo} src={escudo.trim()} nombre={name || "equipo"} />
            <input
              style={inputStyle}
              type="url"
              placeholder="https://..."
              value={escudo}
              onChange={(e) => setEscudo(e.target.value)}
            />
          </div>
        </label>

        <div style={labelStyle}>
          Colores del club
          <span style={ayudaStyle}>Se usan para el fondo de la página del equipo</span>
          <div style={{ display: "flex", gap: 16 }}>
            <label style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 400 }}>
              <input
                type="color"
                value={color1}
                onChange={(e) => setColor1(e.target.value)}
                style={colorStyle}
              />
              Secundario
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 400 }}>
              <input
                type="color"
                value={color2}
                onChange={(e) => setColor2(e.target.value)}
                style={colorStyle}
              />
              Principal
            </label>
          </div>
        </div>

        {/* ===== Información del club ===== */}
        <h3 style={seccionStyle}>🏟️ Información del club</h3>

        <label style={labelStyle}>
          Presidente del club
          <input
            style={inputStyle}
            placeholder="Nombre del presidente"
            value={presidente}
            onChange={(e) => setPresidente(e.target.value)}
          />
        </label>

        <label style={labelStyle}>
          Jugadores leyenda
          <span style={ayudaStyle}>Separa con comas o escribe uno por línea</span>
          <textarea
            style={textareaStyle}
            placeholder={"Ej:\nJugador 1\nJugador 2"}
            value={leyendas}
            onChange={(e) => setLeyendas(e.target.value)}
          />
        </label>

        <label style={labelStyle}>
          Títulos
          <span style={ayudaStyle}>Separa con comas o escribe uno por línea</span>
          <textarea
            style={textareaStyle}
            placeholder={"Ej:\n5 Ligas\n2 Copas del Rey"}
            value={titulos}
            onChange={(e) => setTitulos(e.target.value)}
          />
        </label>

        <div style={{ display: "flex", gap: 12, justifyContent: "flex-end", marginTop: 8 }}>
          <button
            type="button"
            onClick={cancelar}
            style={{ background: "rgba(255,255,255,.12)" }}
          >
            Cancelar
          </button>
          <button type="submit">
            {editando ? "Guardar cambios" : "Guardar"}
          </button>
        </div>
      </form>
    </section>
  );
}