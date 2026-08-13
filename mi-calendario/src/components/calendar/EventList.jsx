// src/components/calendar/EventList.jsx
import React, { useState } from 'react';
import { Plus, Trash2, Edit2, Clock, FileText, Dumbbell } from 'lucide-react';
import { COLOR_MAP } from '../../constants/sportsData';
import WorkoutTrackerModal from '../gym/WorkoutTrackerModal';

export default function EventList({
  selectedDateStr,
  events = {},
  sports = [],
  onOpenForm,
  onEditEvent,
  onDeleteEvent
}) {
  const [selectedWorkoutEvent, setSelectedWorkoutEvent] = useState(null);

  // Normalizamos el acceso a los eventos del día
  const rawEvents = Array.isArray(events) 
    ? events.filter(e => e.date === selectedDateStr)
    : events[selectedDateStr] || [];

  const getSportInfo = (ev) => {
    // Buscar la clave en todas las propiedades posibles donde pudo guardarse
    const key = ev?.sport || ev?.sportId || ev?.type || ev?.category || ev?.title || '';
    
    if (!key) return { label: 'Gimnasio', emoji: '🏋️‍♂️', color: 'bg-orange-500', id: 'gym' };

    const found = sports.find(
      (s) =>
        s.id === key ||
        s.id?.toLowerCase() === String(key).toLowerCase() ||
        s.label?.toLowerCase() === String(key).toLowerCase()
    );

    return (
      found || {
        label: typeof key === 'string' && key.length > 0 ? key : 'Gimnasio',
        emoji: '🏋️‍♂️',
        color: 'bg-orange-500',
        id: key
      }
    );
  };

  const handleSaveWorkout = (updatedWorkoutData) => {
    if (!selectedWorkoutEvent) return;

    // Guardamos los detalles del workout en el evento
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
      {/* Cabecera */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-sm font-bold text-slate-300">Actividades Registradas</h3>
          <p className="text-xs text-slate-500">{selectedDateStr}</p>
        </div>
        <button
          onClick={() => onOpenForm && onOpenForm()}
          className="flex items-center gap-1.5 text-xs bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-3 py-1.5 rounded-lg transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Añadir
        </button>
      </div>

      {/* Lista de eventos */}
      {rawEvents.length === 0 ? (
        <div className="text-center py-6 border border-dashed border-slate-800 rounded-xl">
          <p className="text-xs text-slate-500">No hay actividades registradas en esta fecha</p>
        </div>
      ) : (
        <div className="space-y-2">
          {rawEvents.map((ev, idx) => {
            const sportInfo = getSportInfo(ev);
            const colorCfg = COLOR_MAP[sportInfo.color] || COLOR_MAP['bg-orange-500'] || COLOR_MAP['bg-purple-500'];

            // DETECCIÓN MULTINIVEL (Súper robusta)
            // Revisa cualquier texto dentro del evento buscando pistas de Gimnasio
            const isGymEvent = [
              ev.sport, 
              ev.sportId, 
              ev.type, 
              ev.category, 
              ev.title,
              sportInfo?.id, 
              sportInfo?.label
            ].some(val => 
              val && String(val).toLowerCase().match(/gym|gimnasio|fuerza|pesos|entrenamiento/)
            );

            return (
              <div
                key={ev.id || idx}
                className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-3 space-y-3 hover:border-slate-700 transition-colors"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`text-xl p-2 rounded-xl bg-slate-900 border ${colorCfg?.border || 'border-slate-700'}`}>
                      {sportInfo.emoji}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-white truncate">
                        {ev.title || sportInfo.label}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 mt-0.5">
                        {ev.duration && (
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-slate-500" />
                            {ev.duration} min
                          </span>
                        )}

                        {ev.time && (
                          <span className="flex items-center gap-1 text-slate-400">
                            🕒 {ev.time}
                          </span>
                        )}

                        {/* Indicador visual de volumen si ya tiene series guardadas */}
                        {ev.workoutDetails && (
                          <span className="flex items-center gap-1 text-emerald-400 font-medium bg-emerald-950/40 px-1.5 py-0.5 rounded border border-emerald-800/40">
                            <Dumbbell className="w-3 h-3 text-emerald-400" />
                            {ev.workoutDetails.totalVolume?.toLocaleString() || 0} kg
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

                  {/* Acciones */}
                  <div className="flex items-center gap-1">
                    {onEditEvent && (
                      <button
                        onClick={() => onEditEvent(ev)}
                        className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-indigo-400 rounded-lg transition-colors"
                        title="Editar actividad"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                    )}
                    {onDeleteEvent && (
                      <button
                        onClick={() => onDeleteEvent(ev.id)}
                        className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-red-400 rounded-lg transition-colors"
                        title="Eliminar actividad"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* BOTÓN OBLIGATORIO DE GIMNASIO */}
                {isGymEvent && (
                  <div className="pt-2 border-t border-slate-800/80 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setSelectedWorkoutEvent(ev)}
                      className="w-full sm:w-auto flex items-center justify-center gap-2 text-xs bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-4 py-2 rounded-xl transition-all shadow-md shadow-indigo-600/20 active:scale-95"
                    >
                      <Dumbbell className="w-4 h-4 text-white" />
                      <span>
                        {ev.workoutDetails ? 'Ver / Editar Rutina' : 'Registrar Series y Pesos'}
                      </span>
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