import React from "react";
import Icono from "./Icono";

function Casilla({ valor, onClick }) {
  return (
    <div
      onClick={onClick}
      className="w-20 h-20 bg-[#1f3540] flex items-center justify-center cursor-pointer rounded-xl shadow-[0_6px_0_0_#102028]"
    >
      <Icono
        tipo={valor}
        className={`w-16 h-16 ${
          valor === "X" ? "text-[#31c5bf]" : "text-[#f3b337]"
        }`}
      />
    </div>
  );
}

export default Casilla;
