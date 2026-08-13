// src/utils/workoutUtils.js

// Calcula el volumen total de una sesión o ejercicio en kg
export function calculateTotalVolume(sets = []) {
  return sets.reduce((acc, set) => {
    if (!set.completed) return acc;
    const weight = Number(set.weight) || 0;
    const reps = Number(set.reps) || 0;
    return acc + (weight * reps);
  }, 0);
}

// Estima el 1RM (Fuerza Máxima a 1 repetición) según la mejor serie
export function calculateEstimated1RM(sets = []) {
  const completedSets = sets.filter(s => s.completed && s.reps > 0 && s.weight > 0);
  if (completedSets.length === 0) return 0;

  const maxRM = completedSets.reduce((max, s) => {
    const weight = Number(s.weight);
    const reps = Number(s.reps);
    // Fórmula de Epley
    const epley1RM = reps === 1 ? weight : weight * (1 + reps / 30);
    return epley1RM > max ? epley1RM : max;
  }, 0);

  return Math.round(maxRM * 10) / 10;
}