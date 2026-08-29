"use client";

import { useState } from "react";
import "./globals.css";

const preguntas = [
  ["¿Cuál es la capital de España?", ["Madrid", "Barcelona", "Valencia", "Sevilla"], "Madrid"],
  ["¿Cuánto es 2 + 2?", ["3", "4", "5", "6"], "4"],
  ["¿Cuál de estos es un lenguaje de programación?", ["JavaScript", "Photoshop", "Windows", "Chrome"], "JavaScript"],
  ["¿Cuál es el planeta más grande?", ["Marte", "Venus", "Júpiter", "Mercurio"], "Júpiter"],
  ["¿Cuántos lados tiene un cuadrado?", ["3", "4", "5", "6"], "4"],
];

const DISTANCIA = 100;

export default function Home() {
  const [info, setInfo] = useState(false);
  const [mostrarPregunta, setMostrarPregunta] = useState(false);
  const [actual, setActual] = useState(0);
  const [resultado, setResultado] = useState("");
  const [terminado, setTerminado] = useState(false);
  const [circulos, setCirculos] = useState([{ id: 1, x: 100, y: 130 }]);

  const [pregunta, opciones, correcta] = preguntas[actual];

  const nuevaPosicion = () => {
    for (let i = 0; i < 100; i++) {
      const x = Math.floor(Math.random() * 700) + 50;
      const y = Math.floor(Math.random() * 450) + 50;

      if (
        !circulos.some(c => Math.hypot(x - c.x, y - c.y) < DISTANCIA) &&
        !(x > 750 && y < 120) &&
        !(x < 180 && y > 450)
      ) {
        return { x, y };
      }
    }
    return null;
  };

  const abrirPregunta = () => {
    if (!terminado) {
      setResultado("");
      setMostrarPregunta(true);
    }
  };

  const responder = respuesta => {
    if (respuesta !== correcta) {
      setResultado("Respuesta incorrecta. Inténtalo de nuevo.");
      return;
    }

    setResultado("¡Correcto!");

    setTimeout(() => {
      setMostrarPregunta(false);

      if (actual === preguntas.length - 1) {
        setTerminado(true);
        return;
      }

      const posicion = nuevaPosicion();

      if (posicion) {
        setCirculos(prev => [
          ...prev,
          { id: Date.now(), ...posicion }
        ]);
      }

      setActual(actual + 1);
    }, 800);
  };

  const reiniciar = () => {
    setInfo(false);
    setMostrarPregunta(false);
    setActual(0);
    setResultado("");
    setTerminado(false);
    setCirculos([{ id: 1, x: 100, y: 130 }]);
  };

  return (
    <main id="juego">
      <button id="botonInfo" onClick={() => setInfo(true)}>INFO</button>
      <button id="botonReiniciar" onClick={reiniciar}>REINICIAR</button>

      {circulos.map(c => (
        <button
          key={c.id}
          className="circulo"
          style={{ left: c.x, top: c.y }}
          onClick={abrirPregunta}
        >
          ?
        </button>
      ))}

      {terminado && (
        <div className="victoria">
          <h1>¡Felicidades!</h1>
          <p>Has respondido correctamente todas las preguntas.</p>
          <button onClick={reiniciar}>Jugar otra vez</button>
        </div>
      )}

      {info && (
        <div className="fondoPopup">
          <div className="popup">
            <button className="cerrar" onClick={() => setInfo(false)}>X</button>
            <h2>Información</h2>
            <p>En esta pagina se mostrara la Informacion del juego, las preguntas dadas son placeholders</p>
          </div>
        </div>
      )}

      {mostrarPregunta && (
        <div className="fondoPopup">
          <div className="popup">
            <button className="cerrar" onClick={() => setMostrarPregunta(false)}>
              X
            </button>

            <h2>{pregunta}</h2>

            <div id="opciones">
              {opciones.map(opcion => (
                <button
                  key={opcion}
                  className="opcion"
                  onClick={() => responder(opcion)}
                >
                  {opcion}
                </button>
              ))}
            </div>

            <p
              id="resultado"
              className={resultado === "¡Correcto!" ? "correcto" : "incorrecto"}
            >
              {resultado}
            </p>
          </div>
        </div>
      )}
    </main>
  );
}