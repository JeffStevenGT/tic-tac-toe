import React from "react";

function Icono({ tipo, className }) {
  if (tipo === "X") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
      >
        <line x1="4" y1="4" x2="20" y2="20" />
        <line x1="20" y1="4" x2="4" y2="20" />
      </svg>
    );
  }
  if (tipo === "O") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
      >
        <circle cx="12" cy="12" r="8" />
      </svg>
    );
  }
  return null;
}

export default Icono;
