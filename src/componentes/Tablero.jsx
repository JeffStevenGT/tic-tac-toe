import React from "react";
import Casilla from "./Casilla";

function Tablero({ tablero, manejarClick }) {
  return (
    <>
      {tablero.map((valor, indice) => (
        <Casilla
          key={indice}
          valor={valor}
          onClick={() => manejarClick(indice)}
        />
      ))}
    </>
  );
}

export default Tablero;
