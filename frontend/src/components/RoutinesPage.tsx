import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Dumbbell, CheckCircle2, Circle, Clock, Zap, Calendar as CalendarIcon, Save, ChevronLeft, ChevronRight, Grid3x3, Maximize2 } from 'lucide-react';
import { WorkoutSession } from '../App';
import { Button } from './ui/button';
import { toast } from 'sonner@2.0.3';

interface RoutinesPageProps {
  language: 'es' | 'en';
  saveWorkoutSession: (session: WorkoutSession) => void;
  getWorkoutByDate: (date: string, day: string) => WorkoutSession | undefined;
}

export function RoutinesPage({ language, saveWorkoutSession, getWorkoutByDate }: RoutinesPageProps) {
  const [selectedDayIndex, setSelectedDayIndex] = useState(() => {
    const today = new Date().getDay();
    return today === 0 ? 6 : today - 1; // Ajustar para que lunes sea 0
  });
  const [currentWeekOffset, setCurrentWeekOffset] = useState(0);
  const [viewMode, setViewMode] = useState<'single' | 'grid'>('single');

  const daysEs = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
  const daysEn = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const daysShortEs = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
  const daysShortEn = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const days = language === 'es' ? daysEs : daysEn;
  const daysShort = language === 'es' ? daysShortEs : daysShortEn;

  const routinesTemplate = {
    es: [
      {
        day: 'Lunes',
        focus: 'Pecho y Tríceps',
        exercises: [
          { name: 'Press de banca', sets: '4x10', completed: false },
          { name: 'Aperturas con mancuernas', sets: '3x12', completed: false },
          { name: 'Fondos en paralelas', sets: '3x10', completed: false },
          { name: 'Extensiones de tríceps', sets: '3x12', completed: false }
        ],
        duration: 45,
        calories: 350
      },
      {
        day: 'Martes',
        focus: 'Espalda y Bíceps',
        exercises: [
          { name: 'Dominadas', sets: '4x8', completed: false },
          { name: 'Remo con barra', sets: '4x10', completed: false },
          { name: 'Curl con barra', sets: '3x12', completed: false },
          { name: 'Curl martillo', sets: '3x12', completed: false }
        ],
        duration: 50,
        calories: 380
      },
      {
        day: 'Miércoles',
        focus: 'Piernas',
        exercises: [
          { name: 'Sentadillas', sets: '4x12', completed: false },
          { name: 'Prensa de piernas', sets: '4x15', completed: false },
          { name: 'Peso muerto rumano', sets: '3x10', completed: false },
          { name: 'Elevaciones de talones', sets: '4x15', completed: false }
        ],
        duration: 60,
        calories: 450
      },
      {
        day: 'Jueves',
        focus: 'Hombros y Abdomen',
        exercises: [
          { name: 'Press militar', sets: '4x10', completed: false },
          { name: 'Elevaciones laterales', sets: '3x12', completed: false },
          { name: 'Pájaros', sets: '3x12', completed: false },
          { name: 'Plancha', sets: '3x60s', completed: false }
        ],
        duration: 45,
        calories: 320
      },
      {
        day: 'Viernes',
        focus: 'Full Body',
        exercises: [
          { name: 'Burpees', sets: '3x15', completed: false },
          { name: 'Kettlebell swings', sets: '4x20', completed: false },
          { name: 'Mountain climbers', sets: '3x30', completed: false },
          { name: 'Box jumps', sets: '3x12', completed: false }
        ],
        duration: 40,
        calories: 400
      },
      {
        day: 'Sábado',
        focus: 'Cardio y Core',
        exercises: [
          { name: 'Carrera HIIT', sets: '20 min', completed: false },
          { name: 'Bicicleta', sets: '15 min', completed: false },
          { name: 'Russian twists', sets: '3x20', completed: false },
          { name: 'Leg raises', sets: '3x15', completed: false }
        ],
        duration: 50,
        calories: 420
      },
      {
        day: 'Domingo',
        focus: 'Descanso Activo',
        exercises: [
          { name: 'Yoga', sets: '30 min', completed: false },
          { name: 'Estiramiento', sets: '20 min', completed: false },
          { name: 'Caminata ligera', sets: '30 min', completed: false }
        ],
        duration: 60,
        calories: 200
      }
    ],
    en: [
      {
        day: 'Monday',
        focus: 'Chest and Triceps',
        exercises: [
          { name: 'Bench press', sets: '4x10', completed: false },
          { name: 'Dumbbell flyes', sets: '3x12', completed: false },
          { name: 'Parallel bar dips', sets: '3x10', completed: false },
          { name: 'Tricep extensions', sets: '3x12', completed: false }
        ],
        duration: 45,
        calories: 350
      },
      {
        day: 'Tuesday',
        focus: 'Back and Biceps',
        exercises: [
          { name: 'Pull-ups', sets: '4x8', completed: false },
          { name: 'Barbell rows', sets: '4x10', completed: false },
          { name: 'Barbell curls', sets: '3x12', completed: false },
          { name: 'Hammer curls', sets: '3x12', completed: false }
        ],
        duration: 50,
        calories: 380
      },
      {
        day: 'Wednesday',
        focus: 'Legs',
        exercises: [
          { name: 'Squats', sets: '4x12', completed: false },
          { name: 'Leg press', sets: '4x15', completed: false },
          { name: 'Romanian deadlift', sets: '3x10', completed: false },
          { name: 'Calf raises', sets: '4x15', completed: false }
        ],
        duration: 60,
        calories: 450
      },
      {
        day: 'Thursday',
        focus: 'Shoulders and Abs',
        exercises: [
          { name: 'Military press', sets: '4x10', completed: false },
          { name: 'Lateral raises', sets: '3x12', completed: false },
          { name: 'Reverse flyes', sets: '3x12', completed: false },
          { name: 'Plank', sets: '3x60s', completed: false }
        ],
        duration: 45,
        calories: 320
      },
      {
        day: 'Friday',
        focus: 'Full Body',
        exercises: [
          { name: 'Burpees', sets: '3x15', completed: false },
          { name: 'Kettlebell swings', sets: '4x20', completed: false },
          { name: 'Mountain climbers', sets: '3x30', completed: false },
          { name: 'Box jumps', sets: '3x12', completed: false }
        ],
        duration: 40,
        calories: 400
      },
      {
        day: 'Saturday',
        focus: 'Cardio and Core',
        exercises: [
          { name: 'HIIT running', sets: '20 min', completed: false },
          { name: 'Cycling', sets: '15 min', completed: false },
          { name: 'Russian twists', sets: '3x20', completed: false },
          { name: 'Leg raises', sets: '3x15', completed: false }
        ],
        duration: 50,
        calories: 420
      },
      {
        day: 'Sunday',
        focus: 'Active Recovery',
        exercises: [
          { name: 'Yoga', sets: '30 min', completed: false },
          { name: 'Stretching', sets: '20 min', completed: false },
          { name: 'Light walk', sets: '30 min', completed: false }
        ],
        duration: 60,
        calories: 200
      }
    ]
  };

  // Obtener el lunes de la semana actual (con offset)
  const getMondayOfWeek = (date: Date, offset: number = 0) => {
    const d = new Date(date);
    d.setDate(d.getDate() + (offset * 7));
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    return new Date(d.setDate(diff));
  };

  // Generar fechas de la semana
  const getWeekDates = () => {
    const monday = getMondayOfWeek(new Date(), currentWeekOffset);
    return Array.from({ length: 7 }, (_, i) => {
      const date = new Date(monday);
      date.setDate(monday.getDate() + i);
      return date;
    });
  };

  const weekDates = getWeekDates();

  // Inicializar rutinas con datos guardados
  const [routines, setRoutines] = useState(() => {
    return routinesTemplate[language].map((routine, index) => {
      const dateStr = weekDates[index].toISOString().split('T')[0];
      const savedSession = getWorkoutByDate(dateStr, routine.day);
      
      if (savedSession) {
        return {
          ...routine,
          exercises: savedSession.exercises
        };
      }
      return routine;
    });
  });

  // Actualizar rutinas cuando cambie la semana o el idioma
  useEffect(() => {
    const newWeekDates = getWeekDates();
    setRoutines(routinesTemplate[language].map((routine, index) => {
      const dateStr = newWeekDates[index].toISOString().split('T')[0];
      const savedSession = getWorkoutByDate(dateStr, routine.day);
      
      if (savedSession) {
        return {
          ...routine,
          exercises: savedSession.exercises
        };
      }
      return routine;
    }));
  }, [currentWeekOffset, language]);

  const toggleExercise = (dayIndex: number, exerciseIndex: number) => {
    const newRoutines = [...routines];
    newRoutines[dayIndex].exercises[exerciseIndex].completed = 
      !newRoutines[dayIndex].exercises[exerciseIndex].completed;
    setRoutines(newRoutines);
  };

  const saveRoutine = (dayIndex: number) => {
    const routine = routines[dayIndex];
    const dateStr = weekDates[dayIndex].toISOString().split('T')[0];
    const completedCount = routine.exercises.filter(e => e.completed).length;

    const session: WorkoutSession = {
      date: dateStr,
      day: routine.day,
      exercises: routine.exercises,
      totalExercises: routine.exercises.length,
      completedExercises: completedCount,
      duration: routine.duration,
      calories: routine.calories
    };

    saveWorkoutSession(session);
    
    toast.success(
      language === 'es' 
        ? `✅ Rutina guardada!` 
        : `✅ Routine saved!`,
      {
        description: language === 'es' 
          ? `${routine.day}: ${completedCount}/${routine.exercises.length} ejercicios completados`
          : `${routine.day}: ${completedCount}/${routine.exercises.length} exercises completed`,
        duration: 3000,
      }
    );
  };

  const formatDate = (date: Date) => {
    const day = date.getDate();
    const month = date.toLocaleDateString(language === 'es' ? 'es-ES' : 'en-US', { month: 'short' });
    return `${day} ${month}`;
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isPast = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  const RoutineCard = ({ routine, dayIndex, isCompact = false }: { routine: any; dayIndex: number; isCompact?: boolean }) => {
    const completedCount = routine.exercises.filter((e: any) => e.completed).length;
    const progress = (completedCount / routine.exercises.length) * 100;
    const dateForThisDay = weekDates[dayIndex];
    const isTodayRoutine = isToday(dateForThisDay);

    return (
      <div
        className={`bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow ${
          isTodayRoutine ? 'ring-2 ring-blue-500' : ''
        }`}
      >
        <div className="bg-gradient-to-r from-blue-500 to-green-500 p-6 text-white relative">
          {isTodayRoutine && (
            <div className="absolute top-2 right-2 bg-white text-blue-600 px-3 py-1 rounded-full text-xs">
              {language === 'es' ? 'HOY' : 'TODAY'}
            </div>
          )}
          {isCompact && (
            <h3 className="text-sm mb-1">{routine.day}</h3>
          )}
          <p className={`text-blue-100 ${isCompact ? 'text-sm' : ''}`}>{routine.focus}</p>
          <div className={`${isCompact ? 'mt-2' : 'mt-4'} flex items-center gap-4 text-sm`}>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{routine.duration} min</span>
            </div>
            <div className="flex items-center gap-1">
              <Zap className="w-4 h-4" />
              <span>{routine.calories} kcal</span>
            </div>
          </div>
        </div>

        <div className="p-6">
          {/* Progress Bar */}
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">{language === 'es' ? 'Progreso' : 'Progress'}</span>
              <span className="text-gray-900">{completedCount}/{routine.exercises.length}</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-green-500 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Exercises */}
          {!isCompact && (
            <>
              <div className="space-y-3 mb-4">
                {routine.exercises.map((exercise: any, exerciseIndex: number) => (
                  <button
                    key={exerciseIndex}
                    onClick={() => toggleExercise(dayIndex, exerciseIndex)}
                    className={`w-full flex items-start gap-3 p-3 rounded-lg transition-all ${
                      exercise.completed
                        ? 'bg-green-50 border border-green-200'
                        : 'bg-gray-50 hover:bg-gray-100 border border-gray-200'
                    }`}
                  >
                    {exercise.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1 text-left">
                      <p className={`${exercise.completed ? 'text-green-700 line-through' : 'text-gray-900'}`}>
                        {exercise.name}
                      </p>
                      <p className="text-sm text-gray-500">{exercise.sets}</p>
                    </div>
                  </button>
                ))}
              </div>

              {/* Save Button */}
              <Button
                onClick={() => saveRoutine(dayIndex)}
                className="w-full bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white"
              >
                <Save className="w-4 h-4 mr-2" />
                {language === 'es' ? 'Guardar Progreso' : 'Save Progress'}
              </Button>
            </>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="pt-24 px-4 md:px-8 pb-12 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-green-500 text-white px-6 py-3 rounded-full mb-6">
          <Dumbbell className="w-5 h-5" />
          <span>{language === 'es' ? 'Tu plan semanal' : 'Your weekly plan'}</span>
        </div>
        <h1 className="text-3xl md:text-4xl mb-4 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
          {language === 'es' ? 'Rutinas de Entrenamiento' : 'Training Routines'}
        </h1>
      </motion.div>

      {/* Week Navigation & Day Selector */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-lg p-6 mb-8"
      >
        <div className="flex items-center justify-between mb-6">
          <Button
            onClick={() => setCurrentWeekOffset(currentWeekOffset - 1)}
            variant="outline"
            size="sm"
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            {language === 'es' ? 'Semana anterior' : 'Previous week'}
          </Button>
          
          <div className="text-center">
            <p className="text-gray-600 text-sm">
              {currentWeekOffset === 0 
                ? language === 'es' ? 'Semana Actual' : 'Current Week'
                : currentWeekOffset > 0
                ? language === 'es' ? `${currentWeekOffset} semana${currentWeekOffset > 1 ? 's' : ''} adelante` : `${currentWeekOffset} week${currentWeekOffset > 1 ? 's' : ''} ahead`
                : language === 'es' ? `${Math.abs(currentWeekOffset)} semana${Math.abs(currentWeekOffset) > 1 ? 's' : ''} atrás` : `${Math.abs(currentWeekOffset)} week${Math.abs(currentWeekOffset) > 1 ? 's' : ''} ago`
              }
            </p>
            <p className="text-gray-900">
              {formatDate(weekDates[0])} - {formatDate(weekDates[6])}
            </p>
          </div>

          <Button
            onClick={() => setCurrentWeekOffset(currentWeekOffset + 1)}
            variant="outline"
            size="sm"
          >
            {language === 'es' ? 'Siguiente semana' : 'Next week'}
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>

        {/* Day Selector Tabs */}
        <div className="grid grid-cols-7 gap-2 mb-4">
          {weekDates.map((date, index) => {
            const isTodayDate = isToday(date);
            const isSelected = selectedDayIndex === index && viewMode === 'single';
            const completedCount = routines[index].exercises.filter((e: any) => e.completed).length;
            const totalCount = routines[index].exercises.length;
            const hasProgress = completedCount > 0;

            return (
              <button
                key={index}
                onClick={() => {
                  setSelectedDayIndex(index);
                  setViewMode('single');
                }}
                className={`relative p-3 rounded-xl text-center transition-all ${
                  isSelected
                    ? 'bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-lg scale-105'
                    : isTodayDate
                    ? 'bg-blue-50 text-blue-600 border-2 border-blue-200 hover:bg-blue-100'
                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                }`}
              >
                <p className={`text-xs mb-1 ${isSelected ? 'text-white' : isTodayDate ? 'text-blue-500' : 'text-gray-500'}`}>
                  {daysShort[index]}
                </p>
                <p className={`mb-1 ${isSelected || isTodayDate ? '' : 'text-gray-900'}`}>
                  {date.getDate()}
                </p>
                {hasProgress && (
                  <div className={`w-full h-1 rounded-full mt-1 ${
                    isSelected ? 'bg-white/40' : 'bg-gray-200'
                  }`}>
                    <div
                      className={`h-full rounded-full ${
                        isSelected ? 'bg-white' : 'bg-gradient-to-r from-blue-500 to-green-500'
                      }`}
                      style={{ width: `${(completedCount / totalCount) * 100}%` }}
                    />
                  </div>
                )}
                {isTodayDate && !isSelected && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full border-2 border-white" />
                )}
              </button>
            );
          })}
        </div>

        {/* View Mode Toggle */}
        <div className="flex justify-center gap-2">
          <Button
            onClick={() => setViewMode('single')}
            variant={viewMode === 'single' ? 'default' : 'outline'}
            size="sm"
            className={viewMode === 'single' ? 'bg-gradient-to-r from-blue-500 to-green-500' : ''}
          >
            <Maximize2 className="w-4 h-4 mr-2" />
            {language === 'es' ? 'Vista Detallada' : 'Detailed View'}
          </Button>
          <Button
            onClick={() => setViewMode('grid')}
            variant={viewMode === 'grid' ? 'default' : 'outline'}
            size="sm"
            className={viewMode === 'grid' ? 'bg-gradient-to-r from-blue-500 to-green-500' : ''}
          >
            <Grid3x3 className="w-4 h-4 mr-2" />
            {language === 'es' ? 'Ver Todos' : 'View All'}
          </Button>
        </div>
      </motion.div>

      {/* Routine Display */}
      <AnimatePresence mode="wait">
        {viewMode === 'single' ? (
          <motion.div
            key="single"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="max-w-2xl mx-auto"
          >
            <div className="mb-4 text-center">
              <h2 className="text-2xl text-gray-900">{routines[selectedDayIndex].day}</h2>
              <p className="text-gray-600">{formatDate(weekDates[selectedDayIndex])}</p>
            </div>
            <RoutineCard routine={routines[selectedDayIndex]} dayIndex={selectedDayIndex} />
          </motion.div>
        ) : (
          <motion.div
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {routines.map((routine, dayIndex) => (
              <motion.div
                key={dayIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: dayIndex * 0.05 }}
                onClick={() => {
                  setSelectedDayIndex(dayIndex);
                  setViewMode('single');
                }}
                className="cursor-pointer"
              >
                <RoutineCard routine={routine} dayIndex={dayIndex} isCompact />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}