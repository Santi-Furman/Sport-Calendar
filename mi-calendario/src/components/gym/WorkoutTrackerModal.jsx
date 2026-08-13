// src/components/gym/WorkoutTrackerModal.jsx
import React, { useState, useEffect } from 'react';
import { X, Plus, Trash2, CheckCircle2, Dumbbell, Award } from 'lucide-react';
import { WORKOUT_TEMPLATES } from '../gym/workoutTemplates';
import { calculateTotalVolume } from '../../utils/workoutUtils';

export default function WorkoutTrackerModal({
  isOpen,
  onClose,
  onSave,
  event = null,
  initialData = null // Fallback por compatibilidad
}) {
  const [selectedTemplateId, setSelectedTemplateId] = useState('push');
  const [exercisesLog, setExercisesLog] = useState([]);
  const [generalNotes, setGeneralNotes] = useState('');

  // Sincronización con el evento recibido desde EventList
  useEffect(() => {
    // Si la actividad ya tiene detalles de entrenamiento guardados previos
    const workoutData = event?.workoutDetails || initialData;

    if (workoutData) {
      setSelectedTemplateId(workoutData.templateId || 'push');
      setExercisesLog(workoutData.exercisesLog || []);
      setGeneralNotes(workoutData.notes || '');
    } else {
      loadTemplate(selectedTemplateId);
    }
  }, [isOpen, event, initialData]);

  const loadTemplate = (templateId) => {
    setSelectedTemplateId(templateId);
    const tmpl = WORKOUT_TEMPLATES?.find(t => t.id === templateId);
    if (!tmpl) return;

    // Precargar estructura base del entrenamiento
    const initialLogs = tmpl.exercises.map(ex => ({
      exerciseId: ex.id,
      exerciseName: ex.name,
      targetReps: ex.targetReps,
      sets: Array.from({ length: ex.defaultSets }, (_, i) => ({
        setNumber: i + 1,
        weight: '',
        reps: '',
        completed: false
      }))
    }));

    setExercisesLog(initialLogs);
  };

  if (!isOpen) return null;

  // Actualizar un campo específico de una serie
  const handleSetChange = (exIndex, setIndex, field, value) => {
    const updated = [...exercisesLog];
    updated[exIndex].sets[setIndex][field] = value;
    setExercisesLog(updated);
  };

  // Alternar el estado de completado de una serie
  const toggleSetComplete = (exIndex, setIndex) => {
    const updated = [...exercisesLog];
    const set = updated[exIndex].sets[setIndex];
    set.completed = !set.completed;
    setExercisesLog(updated);
  };

  // Agregar una serie más al ejercicio
  const addSet = (exIndex) => {
    const updated = [...exercisesLog];
    const currentSets = updated[exIndex].sets;
    const lastSet = currentSets[currentSets.length - 1];

    currentSets.push({
      setNumber: currentSets.length + 1,
      weight: lastSet ? lastSet.weight : '',
      reps: lastSet ? lastSet.reps : '',
      completed: false
    });
    setExercisesLog(updated);
  };

  // Eliminar una serie
  const removeSet = (exIndex, setIndex) => {
    const updated = [...exercisesLog];
    if (updated[exIndex].sets.length <= 1) return;
    updated[exIndex].sets.splice(setIndex, 1);
    
    // Renumerar series
    updated[exIndex].sets.forEach((s, idx) => (s.setNumber = idx + 1));
    setExercisesLog(updated);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const allSets = exercisesLog.flatMap(ex => ex.sets);
    
    // Si la función de utilidad no estuviera disponible por alguna razón, hace fallback al cálculo manual
    const totalVolume = typeof calculateTotalVolume === 'function' 
      ? calculateTotalVolume(allSets)
      : allSets.reduce((acc, s) => acc + (Number(s.weight || 0) * Number(s.reps || 0)), 0);

    onSave({
      templateId: selectedTemplateId,
      exercisesLog,
      notes: generalNotes,
      totalVolume,
      completedAt: new Date().toISOString()
    });
    onClose();
  };

  const hasSavedDetails = !!(event?.workoutDetails || initialData);

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-2 sm:p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Encabezado */}
        <div className="flex justify-between items-center p-4 border-b border-slate-800 bg-slate-950/50">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-indigo-500/10 border border-indigo-500/20 rounded-xl">
              <Dumbbell className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Registro de Entrenamiento</h3>
              <p className="text-xs text-slate-400">Guarda tus series, reps y pesos</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cuerpo con scroll */}
        <div className="p-4 overflow-y-auto space-y-6 flex-1">
          
          {/* Selector de Rutina / Plantilla */}
          {!hasSavedDetails && WORKOUT_TEMPLATES && (
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-2">Seleccionar Rutina:</label>
              <div className="grid grid-cols-3 gap-2">
                {WORKOUT_TEMPLATES.map((tmpl) => (
                  <button
                    key={tmpl.id}
                    type="button"
                    onClick={() => loadTemplate(tmpl.id)}
                    className={`py-2 px-3 rounded-xl border text-xs font-medium flex items-center justify-center gap-2 transition-all ${
                      selectedTemplateId === tmpl.id
                        ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300 font-bold'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <span>{tmpl.emoji}</span>
                    <span className="truncate">{tmpl.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Lista de Ejercicios */}
          <div className="space-y-4">
            {exercisesLog.map((ex, exIdx) => (
              <div key={ex.exerciseId || exIdx} className="bg-slate-950 border border-slate-800/80 rounded-xl p-3.5 space-y-3">
                <div className="flex justify-between items-center">
                  <h4 className="text-sm font-bold text-slate-200">{ex.exerciseName}</h4>
                  <span className="text-[11px] bg-slate-900 border border-slate-800 text-slate-400 px-2 py-0.5 rounded-md">
                    Meta: {ex.targetReps} reps
                  </span>
                </div>

                {/* Tabla de Series */}
                <div className="space-y-2">
                  <div className="grid grid-cols-12 text-[10px] font-semibold text-slate-500 px-1 text-center">
                    <span className="col-span-2 text-left">SERIE</span>
                    <span className="col-span-4">KG</span>
                    <span className="col-span-4">REPS</span>
                    <span className="col-span-2">LISTO</span>
                  </div>

                  {ex.sets.map((set, setIdx) => (
                    <div key={setIdx} className="grid grid-cols-12 gap-2 items-center text-center">
                      <span className="col-span-2 text-xs font-bold text-slate-400 text-left">
                        #{set.setNumber}
                      </span>
                      <input
                        type="number"
                        step="0.5"
                        placeholder="0"
                        value={set.weight}
                        onChange={(e) => handleSetChange(exIdx, setIdx, 'weight', e.target.value)}
                        className="col-span-4 bg-slate-900 border border-slate-800 rounded-lg py-1 px-2 text-center text-sm text-white focus:border-indigo-500 focus:outline-none"
                      />
                      <input
                        type="number"
                        placeholder="0"
                        value={set.reps}
                        onChange={(e) => handleSetChange(exIdx, setIdx, 'reps', e.target.value)}
                        className="col-span-4 bg-slate-900 border border-slate-800 rounded-lg py-1 px-2 text-center text-sm text-white focus:border-indigo-500 focus:outline-none"
                      />
                      <div className="col-span-2 flex justify-center items-center gap-1">
                        <button
                          type="button"
                          onClick={() => toggleSetComplete(exIdx, setIdx)}
                          className={`p-1 rounded-lg transition-colors ${
                            set.completed ? 'text-green-400 bg-green-500/10' : 'text-slate-600 hover:text-slate-400'
                          }`}
                        >
                          <CheckCircle2 className="w-5 h-5" />
                        </button>
                        {ex.sets.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeSet(exIdx, setIdx)}
                            className="p-1 text-slate-600 hover:text-red-400 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => addSet(exIdx)}
                  className="w-full py-1.5 border border-dashed border-slate-800 hover:border-slate-700 text-slate-400 text-xs rounded-lg flex items-center justify-center gap-1 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" /> Añadir Serie
                </button>
              </div>
            ))}
          </div>

          {/* Notas Generales */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">Notas de la sesión:</label>
            <textarea
              rows="2"
              placeholder="Ej. Sabor de boca amargo en la última serie de banca. Dormí 6 horas."
              value={generalNotes}
              onChange={(e) => setGeneralNotes(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 resize-none"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/50 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-500 transition-colors flex items-center gap-1.5"
          >
            <Award className="w-4 h-4" /> Guardar Entrenamiento
          </button>
        </div>

      </div>
    </div>
  );
}