// Posición [x, z] de cada estación sobre la placa y tamaño de la placa. `next` es el zócalo libre del final.
export const LAYOUTS = {
  wide: {
    slab: [18.6, 9.4], pitch: 0.72, yaw: -0.2,
    at: { soporte: [-7, 1.9], campus: [-3.5, -1.3], fullservice: [0.7, -2.2], essa: [2.3, 2.5], panel: [5, -0.9], next: [7.5, 2.7] },
    // año serigrafiado: desplazamiento desde la estación y alineación
    year: { soporte: [-1.15, 1.45, "right"], campus: [-1.45, -0.95, "right"], fullservice: [-1.15, 1.45, "right"], essa: [1.15, 1.45, "left"], panel: [1.5, -0.75, "left"] },
  },
  tall: {
    slab: [7.4, 17], pitch: 0.92, yaw: 0,
    at: { soporte: [-1.8, -6], campus: [1.7, -4.1], fullservice: [-1.8, -1.3], essa: [1.8, 0.9], panel: [-1.7, 3.7], next: [1.7, 6.2] },
  },
};

export const LINKS = [
  { from: "soporte", to: "campus", cables: ["base"] },
  { from: "campus", to: "fullservice", cables: ["auto", "back"] },
  { from: "campus", to: "essa", cables: ["back", "front"] },
  { from: "fullservice", to: "panel", cables: ["auto", "back", "front"] },
];

/* Ruta de una pista: tramos rectos unidos a 45°, como en una placa real. `o` separa pistas paralelas. */
export function route([x1, z1], [x2, z2], o = 0) {
  const flip = Math.abs(z2 - z1) > Math.abs(x2 - x1); // si domina la vertical, se traza con los ejes cambiados
  const [a1, b1, a2, b2] = flip ? [z1, x1, z2, x2] : [x1, z1, x2, z2];
  const sa = Math.sign(a2 - a1) || 1, sb = Math.sign(b2 - b1) || 1, d = Math.abs(b2 - b1) / 2;
  const mid = (a1 + a2) / 2 - sa * sb * o * Math.tan(Math.PI / 8);
  const pts = [[a1, b1 + o], [mid - sa * d, b1 + o], [mid + sa * d, b2 + o], [a2, b2 + o]];
  return flip ? pts.map(([a, b]) => [b, a]) : pts;
}
