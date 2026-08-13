// src/components/calendar/EventList.jsx
import React, { useState } from 'react';
import { Plus, Trash2, Edit2, Clock, FileText, Dumbbell } from 'lucide-react';
import { COLOR_MAP } from '../../constants/sportsData';
import WorkoutTrackerModal from './WorkoutTrackerModal';

export default function EventList({
  selectedDateStr,
  events = {},
  sports = [],
  onOpenForm,
  onEditEvent,
  onDeleteEvent
}) {
  const [selectedWorkoutEvent, setSelectedWorkoutEvent] = useState(null);

  const dayEvents = events[selectedDateStr] || [];

  const getSportInfo = (sportKey) => {
    return (
      sports.find(
        (s) => s.id === sportKey || s.label?.toLowerCase() === sportKey?.toLowerCase()
      ) || {
        label: 'Actividad',
        emoji: '🏆',
        color: 'bg-purple-500'
      }
    );
  };

  const handleSaveWorkout = (updatedWorkoutData) => {
    if (!selectedWorkoutEvent) return;

    // Actualizamos el evento existente agregando los detalles del workout
    const updatedEvent = {
      ...selectedWorkoutEvent,
      workoutDetails: updatedWorkoutData
    };

    if (onEditEvent) {
      onEditEvent(updatedEvent);
    }

    setSelectedWorkoutEvent(null);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-4">
      {/* Cabecera de la sección */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-sm font-bold text-slate-300">Actividades Registradas</h3>
          <p className="text-xs text-slate-500">{selectedDateStr}</p>
        </div>
        <button
          onClick={() => onOpenForm()}
          className="flex items-center gap-1.5 text-xs bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-3 py-1.5 rounded-lg transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Añadir
        </button>
      </div>

      {/* Lista de eventos */}
      {dayEvents.length === 0 ? (
        <div className="text-center py-6 border border-dashed border-slate-800 rounded-xl">
          <p className="text-xs text-slate-500">No hay actividades registradas en esta fecha</p>
        </div>
      ) : (
        <div className="space-y-2">
          {dayEvents.map((ev) => {
            const sportKey = ev.sport || ev.sportId;
            const sportInfo = getSportInfo(sportKey);
            const colorCfg = COLOR_MAP[sportInfo.color] || COLOR_MAP['bg-purple-500'];

            // Comprobar si el evento pertenece a Gimnasio / Entrenamiento
            const isGymEvent =
              sportKey?.toLowerCase().includes('gimnasio') ||
              sportKey?.toLowerCase().includes('gym') ||
              sportInfo.label?.toLowerCase().includes('gimnasio') ||
              sportInfo.label?.toLowerCase().includes('gym');

            return (
              <div
                key={ev.id}
                className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-3 space-y-2 hover:border-slate-700 transition-colors"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`text-xl p-2 rounded-xl bg-slate-900 border ${colorCfg.border}`}>
                      {sportInfo.emoji}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-white truncate">{sportInfo.label}</p>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 mt-0.5">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-500" />
                          {ev.duration} min
                        </span>

                        {/* Mostrar resumen si ya tiene WorkoutDetails guardados */}
                        {ev.workoutDetails && (
                          <span className="flex items-center gap-1 text-emerald-400 font-medium">
                            <Dumbbell className="w-3 h-3 text-emerald-500" />
                            {ev.workoutDetails.totalVolume?.toLocaleString() || 0} kg movidos
                          </span>
                        )}

                        {ev.notes && (
                          <span className="flex items-center gap-1 truncate max-w-[150px]">
                            <FileText className="w-3 h-3 text-slate-500" />
                            {ev.notes}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Acciones del Evento */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onEditEvent(ev)}
                      className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-indigo-400 rounded-lg transition-colors"
                      title="Editar actividad"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDeleteEvent(ev.id)}
                      className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-red-400 rounded-lg transition-colors"
                      title="Eliminar actividad"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Botón especial para Registrar / Ver Rutina de Gym */}
                {isGymEvent && (
                  <div className="pt-2 border-t border-slate-800/60 flex justify-end">
                    <button
                      onClick={() => setSelectedWorkoutEvent(ev)}
                      className="flex items-center gap-1.5 text-xs bg-indigo-950/70 hover:bg-indigo-900/80 text-indigo-300 border border-indigo-800/60 font-medium px-2.5 py-1 rounded-lg transition-all"
                    >
                      <Dumbbell className="w-3.5 h-3.5 text-indigo-400" />
                      {ev.workoutDetails ? 'Ver / Editar Rutina' : 'Registrar Series y Pesos'}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Modal de Detalle de Entrenamiento */}
      {selectedWorkoutEvent && (
        <WorkoutTrackerModal
          isOpen={!!selectedWorkoutEvent}
          onClose={() => setSelectedWorkoutEvent(null)}
          event={selectedWorkoutEvent}
          onSave={handleSaveWorkout}
        />
      )}
    </div>
  );
}