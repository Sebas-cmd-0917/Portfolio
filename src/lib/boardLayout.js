// Posición de cada estación en unidades de tablero (u = derecha, v = abajo en el plano) y tamaño visible.
export const LAYOUTS = {
  wide: { size: [15.4, 7.6], at: { soporte: [-6.1, 1.6], campus: [-2.7, 0.1], fullservice: [1.5, -2.5], essa: [3.3, 3.5], panel: [5.9, -1.2] } },
  tall: { size: [6, 11.8], at: { soporte: [-1.6, -6.1], campus: [1.25, -3.4], fullservice: [-1.35, 0.3], essa: [1.5, 3.4], panel: [-1.35, 6.2] } },
};
// Cámara isométrica: el plano se ve comprimido en vertical por sen(35,26°)
export const TILT = 1 / Math.sqrt(3);
