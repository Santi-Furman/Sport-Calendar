// src/constants/workoutTemplates.js

export const WORKOUT_TEMPLATES = [
  {
    id: 'push',
    name: 'Push (Pecho, Hombro, Tríceps)',
    emoji: '🏋️‍♂️',
    color: 'bg-orange-500',
    exercises: [
      { id: 'press_banca', name: 'Press de Banca Plano', targetReps: '8-10', defaultSets: 4 },
      { id: 'press_inclinado', name: 'Press Inclinado con Mancuernas', targetReps: '10-12', defaultSets: 3 },
      { id: 'fondos', name: 'Fondos', targetReps: '10-12', defaultSets: 3 },
      { id: 'extension_polea', name: 'Extensión de Tríceps en Polea', targetReps: '10-12', defaultSets: 3 },
      { id: 'press_militar', name: 'Press Militar', targetReps: '8-10', defaultSets: 3 },
      { id: 'elevaciones_laterales', name: 'Elevaciones Laterales', targetReps: '12-15', defaultSets: 4 }
    ]
  },
  {
    id: 'pull',
    name: 'Pull (Espalda, Bíceps)',
    emoji: '💪',
    color: 'bg-blue-500',
    exercises: [
      { id: 'dominadas', name: 'Dominadas / Jalón al Pecho', targetReps: '8-10', defaultSets: 4 },
      { id: 'remo_barra', name: 'Remo con Barra', targetReps: '8-10', defaultSets: 4 },
      { id: 'remogiro_polea', name: 'Remo Gironda / Unilateral', targetReps: '10-12', defaultSets: 3 },
      { id: 'curl_biceps', name: 'Curl de Bíceps con Barra', targetReps: '10-12', defaultSets: 3 },
      { id: 'curl_martillo', name: 'Curl Martillo', targetReps: '12-15', defaultSets: 3 }
    ]
  },
  {
    id: 'legs',
    name: 'Legs (Pierna y Abdomen)',
    emoji: '🦵',
    color: 'bg-green-500',
    exercises: [
      { id: 'sentadilla', name: 'Sentadilla Libre / Trasera', targetReps: '6-8', defaultSets: 4 },
      { id: 'prensa', name: 'Prensa 45°', targetReps: '10-12', defaultSets: 3 },
      { id: 'peso_muerto_rumano', name: 'Peso Muerto Rumano', targetReps: '8-10', defaultSets: 3 },
      { id: 'extension_cuadriceps', name: 'Extensión de Cuádriceps', targetReps: '12-15', defaultSets: 3 },
      { id: 'elevacion_talones', name: 'Elevación de Talones (Gemelos)', targetReps: '15-20', defaultSets: 4 }
    ]
  }
];