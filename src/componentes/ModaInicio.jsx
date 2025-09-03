import React, { useState } from "react";
import Icono from "./Icono";

function ModalInicio({ onConfigurarJuego }) {
  const [simboloSeleccionado, setSimboloSeleccionado] = useState("x");

  function manejarSeleccionSimbolo(simbolo) {
    setSimboloSeleccionado(simbolo);
  }

  function manejarVsCPU() {
    onConfigurarJuego("maquina", simboloSeleccionado.toUpperCase());
  }

  function manejarVsPlayer() {
    onConfigurarJuego("jugador", simboloSeleccionado.toUpperCase());
  }

  return (
    <div className="fixed inset-0 w-full h-full flex items-center justify-center absolute z-30">
      <div className="w-full h-full bg-[#192a33] opacity-70 absolute z-10 gap-2"></div>
      <div className="flex flex-col bg-[#192a33] w-[320px] rounded-2xl text-center z-20 gap-7">
        <div className="flex justify-center items-center gap-1">
          <Icono tipo="X" className="w-8 h-8 text-[#31c5bf]" />
          <Icono tipo="O" className="w-8 h-8 text-[#f3b337]" />
        </div>
        <div className=" bg-[#1f3540] p-4 rounded-2xl">
          <h1 className="text-xl font-bold text-white">YOUR MARK</h1>
          <div className="bg-[#192a32] p-2 rounded-xl mb-4 mt-5 mx-2">
            <button
              onClick={() => manejarSeleccionSimbolo("x")}
              className={`flex-1 w-[50%] py-3 rounded-lg transition-all cursor-pointer ${
                simboloSeleccionado === "x"
                  ? "bg-[#a8bec9] shadow-inner"
                  : "bg-transparent hover:bg-[#2a3b46]"
              }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`w-8 h-8 mx-auto ${
                  simboloSeleccionado === "x"
                    ? "text-[#1a2a33]"
                    : "text-[#a8bec9]"
                }`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="6"
              >
                <line x1="4" y1="4" x2="20" y2="20" />
                <line x1="20" y1="4" x2="4" y2="20" />
              </svg>
            </button>
            <button
              onClick={() => manejarSeleccionSimbolo("o")}
              className={`flex-1 py-3 w-[50%] rounded-lg transition-all cursor-pointer ${
                simboloSeleccionado === "o"
                  ? "bg-[#a8bec9] shadow-inner"
                  : "bg-transparent hover:bg-[#2a3b46]"
              }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`w-8 h-8 mx-auto ${
                  simboloSeleccionado === "o"
                    ? "text-[#1a2a33]"
                    : "text-[#a8bec9]"
                }`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="5"
              >
                <circle cx="12" cy="12" r="8" />
              </svg>
            </button>
          </div>
          <p className="text-[#a8bec9] text-xs font-semibold">
            REMEMBER: X GOES FIRST
          </p>
        </div>
        <div className="space-y-4">
          <button
            onClick={manejarVsCPU}
            className="w-full bg-[#31c4be] hover:bg-[#65e9e4]  text-[#1a2a33] font-bold py-3 px-6 rounded-xl shadow-[0_6px_0_0_#19938e] hover:shadow-[0_6px_0_0_#19938e] transition-all duration-200 active:shadow-[0_2px_0_0_#19938e] active:translate-y-1"
          >
            NEW GAME (VS CPU)
          </button>
          <button
            onClick={manejarVsPlayer}
            className="w-full bg-[#f2b237] hover:bg-[#ffd278] text-[#1a2a33] font-bold py-3 px-6 rounded-xl shadow-[0_6px_0_0_#cc8b13] hover:shadow-[0_6px_0_0_#cc8b13] transition-all duration-200 active:shadow-[0_2px_0_0_#cc8b13] active:translate-y-1"
          >
            NEW GAME (VS PLAYER)
          </button>
        </div>
      </div>
    </div>
  );
}

export default ModalInicio;
