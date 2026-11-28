import { useState } from "react";

// Muestra el escudo del club. Si no tiene o la imagen falla, muestra ⚽
export default function Escudo({ src, nombre, className = "" }) {
  const [fallo, setFallo] = useState(false);

  return (
    <span className={`escudo ${className}`}>
      {src && !fallo ? (
        <img
          src={src}
          alt={`Escudo de ${nombre}`}
          loading="lazy"
          decoding="async"
          onError={() => setFallo(true)}
        />
      ) : (
        <span className="escudo-vacio">⚽</span>
      )}
    </span>
  );
}
