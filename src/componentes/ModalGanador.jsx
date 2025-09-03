import React from "react";
import Icono from "./Icono";

function ModalGanador({ ganador, onNuevaPartida, manejarReinicio }) {
  return (
    <div className="fixed inset-0 w-full h-full flex items-center justify-center absolute z-20">
      <div className="w-full h-full bg-black opacity-70 absolute z-10"></div>
      <div className="bg-[#1f3540] w-full p-6 rounded text-center z-20">
        <h2 className="text-white text-lg ">
          {ganador === "TIE" ? "TIE!" : "WIN!"}
        </h2>
        {ganador !== "Empate" && (
          <div className="flex items-center justify-center my-3">
            <Icono
              tipo={ganador}
              className={`w-16 h-16 ${
                ganador === "X" ? "text-[#31c5bf]" : "text-[#f3b337]"
              }`}
            />
            <p
              className={`text-center ml-3 text-2xl font-bold ${
                ganador === "X" ? "text-[#31c5bf]" : "text-[#f3b337]"
              }`}
            >
              TAKES THE ROUND
            </p>
          </div>
        )}
        <div className="flex gap-3 justify-center items-center">
          <button
            onClick={manejarReinicio}
            className="bg-[#a9bec8] text-[#182a33] font-bold px-4 py-2 mt-4 rounded hover:bg-[#b7cdd8] shadow-[0_5px_0_0_#6a8997] cursor-pointer"
          >
            QUIT
          </button>
          <button
            onClick={onNuevaPartida}
            className="bg-[#f2b237] text-[#182a33] font-bold px-4 py-2 mt-4 rounded hover:bg-[#f1c366] shadow-[0_5px_0_0_#cc8b13] cursor-pointer"
          >
            NEXT ROUND
          </button>
        </div>
      </div>
    </div>
  );
}

export default ModalGanador;
