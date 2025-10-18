// =================================================================
// MÓDULO 2: UTILS (Simula utils.js)
// Funções auxiliares para cálculos e posições.
// =================================================================
const UTILS = {
    getCirclePosition: (index, total, radiusPercent) => {
        const angle = 2 * Math.PI * (index / total) - (Math.PI / 2);
        const x = 50 + radiusPercent * Math.cos(angle);
        const y = 50 + radiusPercent * Math.sin(angle);
        return { x: x.toFixed(2), y: y.toFixed(2) };
    }
};