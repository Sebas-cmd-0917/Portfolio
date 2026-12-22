// Posición de cada estación en unidades de tablero (u = derecha, v = abajo en el plano) y tamaño visible.
export const LAYOUTS = {
  wide: { size: [15.4, 7.6], at: { soporte: [-6.1, 1.6], campus: [-2.7, 0.1], fullservice: [1.5, -2.5], essa: [3.3, 3.5], panel: [5.9, -1.2] } },
  tall: { size: [6, 11.4], at: { soporte: [-1.6, -6.9], campus: [1.25, -4.2], fullservice: [-1.35, -0.5], essa: [1.5, 2.6], panel: [-1.35, 5.4] } },
};
// Cámara isométrica: el plano se ve comprimido en vertical por sen(35,26°)
export const TILT = 1 / Math.sqrt(3);
