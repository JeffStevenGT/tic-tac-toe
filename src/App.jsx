import React, { useState, useEffect } from "react";
import Marcador from "./componentes/Marcador";
import ModalGanador from "./componentes/ModalGanador";
import ModalInicio from "./componentes/ModaInicio";
import ControlesSuperiores from "./componentes/ControlesSuperiores";
import Tablero from "./componentes/Tablero";
import { combinacionesGanadoras } from "./Utils/combinacionesGanadoras";

function App() {
  const [tablero, setTablero] = useState(Array(9).fill(null));
  const [turno, setTurno] = useState("X");
  const [victoriasX, setVictoriasX] = useState(0);
  const [victoriasO, setVictoriasO] = useState(0);
  const [ganador, setGanador] = useState(null);
  const [juegoConfigurado, setJuegoConfigurado] = useState(false);
  const [tipoJuego, setTipoJuego] = useState("jugador");
  const [simboloJugador, setSimboloJugador] = useState("X");

  // verificar si hay un ganador
  function verificarGanador(tableroActual) {
    for (let combo of combinacionesGanadoras) {
      const [a, b, c] = combo;
      if (
        tableroActual[a] &&
        tableroActual[a] === tableroActual[b] &&
        tableroActual[a] === tableroActual[c]
      ) {
        return tableroActual[a];
      }
    }
    return null;
  }

  // configuracion inicial del juego
  function manejarConfiguracionJuego(tipo, simbolo) {
    setTipoJuego(tipo);
    setSimboloJugador(simbolo);
    setJuegoConfigurado(true);
    setTurno("X");
  }

  // movimiento aleatorio
  useEffect(() => {
    if (
      juegoConfigurado &&
      tipoJuego === "maquina" &&
      turno !== simboloJugador &&
      !ganador
    ) {
      const casillasVacias = tablero
        .map((valor, indice) => (valor === null ? indice : null))
        .filter((indice) => indice !== null);

      if (casillasVacias.length > 0) {
        const indiceAleatorio =
          casillasVacias[Math.floor(Math.random() * casillasVacias.length)];

        const timer = setTimeout(() => {
          hacerMovimiento(indiceAleatorio);
        }, 2000);

        return () => clearTimeout(timer);
      }
    }
  }, [turno, juegoConfigurado, tipoJuego, tablero, ganador, simboloJugador]);

  // Realizar un movimiento
  function hacerMovimiento(indice) {
    if (tablero[indice] || ganador) {
      return;
    }

    const nuevoTablero = [...tablero];
    nuevoTablero[indice] = turno;
    setTablero(nuevoTablero);

    const nuevoGanador = verificarGanador(nuevoTablero);
    if (nuevoGanador) {
      setGanador(nuevoGanador);
      if (nuevoGanador === "X") {
        setVictoriasX(victoriasX + 1);
      } else {
        setVictoriasO(victoriasO + 1);
      }
    } else if (nuevoTablero.every((casilla) => casilla)) {
      setGanador("Empate");
    } else {
      setTurno(turno === "X" ? "O" : "X");
    }
  }

  // clic en una casilla
  function manejarClick(indice) {
    if (tipoJuego === "maquina" && turno !== simboloJugador) {
      return;
    }

    hacerMovimiento(indice);
  }

  // Manejar el inicio de una nueva partida
  function manejarNuevaPartida() {
    setTablero(Array(9).fill(null));
    // la X va primero en una nueva partida siempre
    setTurno("X");
    setGanador(null);
  }

  // reinicio completo del juego
  function manejarReinicio() {
    setVictoriasX(0);
    setVictoriasO(0);
    setJuegoConfigurado(false);
    setTablero(Array(9).fill(null));
    setGanador(null);
  }

  return (
    <div className="bg-[#192a32] text-white flex flex-col items-center justify-center h-screen w-screen relative font-[M_PLUS_Rounded_1c]">
      {!juegoConfigurado && (
        <ModalInicio onConfigurarJuego={manejarConfiguracionJuego} />
      )}
      {juegoConfigurado && (
        <div className="grid grid-cols-3 gap-4 w-[300px]">
          <ControlesSuperiores
            turno={turno}
            manejarReinicio={manejarReinicio}
          />
          <Tablero tablero={tablero} manejarClick={manejarClick} />
          <Marcador victoriasX={victoriasX} victoriasO={victoriasO} />
        </div>
      )}
      {ganador && (
        <ModalGanador
          ganador={ganador}
          onNuevaPartida={manejarNuevaPartida}
          manejarReinicio={manejarReinicio}
        />
      )}
    </div>
  );
}

export default App;
