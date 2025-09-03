import React from "react";
import Icono from "./Icono";

function ControlesSuperiores({ turno, manejarReinicio }) {
  return (
    <>
      <div className="flex justify-start items-center gap-1">
        <Icono tipo="X" className="w-4 h-4 text-[#31c5bf]" />
        <Icono tipo="O" className="w-4 h-4 text-[#f3b337]" />
      </div>
      <div className="text-lg flex items-center justify-center gap-1 bg-[#1f3540] rounded-xl shadow-[0_6px_0_0_#102028] px-4 py-2">
        <span className="font-bold text-[#a4bbc7] text-[15px]">TURN</span>
        <span className="w-4 h-4">
          <Icono
            className={`w-4 h-4 ${
              turno === "X" ? "text-[#31c5bf]" : "text-[#f3b337]"
            }`}
            tipo={turno}
          />
        </span>
      </div>
      <div className="flex justify-end items-center">
        <button
          onClick={manejarReinicio}
          className="bg-[#a9bec8] h-8 w-8 flex flex-col items-center justify-center rounded-lg px-3 shadow-[0_5px_0_0_#6a8997] cursor-pointer hover:scale-90 transition-transform duration-200"
        >
          <svg
            className="arrow-circle"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            height="24"
            width="24"
          >
            <path
              fill="#000000"
              d="M12 20c-2.21665 0 -4.10415 -0.77915 -5.6625 -2.3375C4.779165 16.10415 4 14.21665 4 12c0 -2.21665 0.779165 -4.10415 2.3375 -5.6625C7.89585 4.779165 9.78335 4 12 4c1.41665 0 2.65835 0.2875 3.725 0.8625 1.06665 0.575 1.99165 1.3625 2.775 2.3625V4h1.5v6.35H13.65v-1.5h4.2c-0.63335 -1 -1.44165 -1.80835 -2.425 -2.425C14.44165 5.80835 13.3 5.5 12 5.5c-1.81665 0 -3.35415 0.62915 -4.6125 1.8875C6.12915 8.64585 5.5 10.18335 5.5 12c0 1.81665 0.62915 3.35415 1.8875 4.6125C8.64585 17.87085 10.18335 18.5 12 18.5c1.38335 0 2.65 -0.39585 3.8 -1.1875s1.95 -1.8375 2.4 -3.1375h1.55c-0.48335 1.75 -1.44165 3.15835 -2.875 4.225C15.44165 19.46665 13.81665 20 12 20Z"
              strokeWidth="1.5"
            ></path>
          </svg>
        </button>
      </div>
    </>
  );
}

export default ControlesSuperiores;
