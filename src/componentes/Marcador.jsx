import React from "react";

function Marcador({ victoriasX, victoriasO }) {
  return (
    <>
      <div className="w-20 h-15 bg-[#30c5be] flex flex-col items-center justify-center rounded-xl shadow-[0_6px_0_0_#267c7c]">
        <div className="text-[#182a33] font-bold text-xs">Victories: X</div>
        <div className="text-[#182a33] font-bold text-xl">{victoriasX}</div>
      </div>
      <div></div>
      <div className="w-20 h-15 bg-[#f2b336] flex flex-col items-center justify-center rounded-xl shadow-[0_6px_0_0_#ad8128]">
        <div className="text-[#182a33] font-bold text-xs">Victories: O</div>
        <div className="text-[#182a33] font-bold text-xl">{victoriasO}</div>
      </div>
    </>
  );
}

export default Marcador;
