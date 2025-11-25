import { Dumbbell, Calendar, Trophy, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { WorkoutSession } from '../App';
import { useMemo } from 'react';

interface HomePageProps {
  onNavigate: (page: 'inicio' | 'formulario' | 'rutinas' | 'progreso' | 'perfil' | 'configuracion') => void;
  language: 'es' | 'en';
  workoutHistory: WorkoutSession[];
}

export function HomePage({ onNavigate, language, workoutHistory }: HomePageProps) {
  const motivationalQuotes = {
    es: [
      '¡Cada día es una nueva oportunidad para ser mejor!',
      'El único mal entrenamiento es el que no hiciste',
      'Tu única competencia eres tú mismo',
      'El dolor de hoy es la fuerza de mañana'
    ],
    en: [
      'Every day is a new opportunity to be better!',
      'The only bad workout is the one you didn\'t do',
      'Your only competition is yourself',
      'Today\'s pain is tomorrow\'s strength'
    ]
  };

  const quote = motivationalQuotes[language][Math.floor(Math.random() * motivationalQuotes[language].length)];

  // Calcular estadísticas reales
  const stats = useMemo(() => {
    const now = new Date();
    const thisMonth = workoutHistory.filter(session => {
      const sessionDate = new Date(session.date);
      return sessionDate.getMonth() === now.getMonth() && 
             sessionDate.getFullYear() === now.getFullYear();
    });

    // Calcular racha actual
    const sortedDates = [...new Set(workoutHistory.map(s => s.date))].sort().reverse();
    let streak = 0;
    let expectedDate = new Date();
    
    for (const dateStr of sortedDates) {
      const sessionDate = new Date(dateStr);
      sessionDate.setHours(0, 0, 0, 0);
      expectedDate.setHours(0, 0, 0, 0);
      
      const diffDays = Math.floor((expectedDate.getTime() - sessionDate.getTime()) / (1000 * 60 * 60 * 24));
      
      if (diffDays === 0 || diffDays === 1) {
        streak++;
        expectedDate = new Date(sessionDate);
        expectedDate.setDate(expectedDate.getDate() - 1);
      } else {
        break;
      }
    }

    // Calcular calorías de esta semana
    const monday = new Date(now);
    monday.setDate(now.getDate() - now.getDay() + 1);
    monday.setHours(0, 0, 0, 0);
    
    const thisWeek = workoutHistory.filter(session => {
      const sessionDate = new Date(session.date);
      return sessionDate >= monday;
    });

    const weeklyCalories = thisWeek.reduce((sum, s) => sum + s.calories, 0);

    return {
      monthWorkouts: thisMonth.length,
      streak: streak,
      weeklyCalories: weeklyCalories
    };
  }, [workoutHistory]);

  const quickActions = [
    {
      icon: Dumbbell,
      title: language === 'es' ? 'Nueva Rutina' : 'New Routine',
      description: language === 'es' ? 'Genera tu rutina personalizada' : 'Generate your custom routine',
      color: 'from-blue-500 to-blue-600',
      action: () => onNavigate('formulario')
    },
    {
      icon: Calendar,
      title: language === 'es' ? 'Mis Rutinas' : 'My Routines',
      description: language === 'es' ? 'Ver tus rutinas guardadas' : 'View your saved routines',
      color: 'from-green-500 to-green-600',
      action: () => onNavigate('rutinas')
    },
    {
      icon: Trophy,
      title: language === 'es' ? 'Mi Progreso' : 'My Progress',
      description: language === 'es' ? 'Revisa tus logros' : 'Check your achievements',
      color: 'from-orange-500 to-orange-600',
      action: () => onNavigate('progreso')
    }
  ];

  // Últimas actividades
  const recentActivities = useMemo(() => {
    return workoutHistory
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 3);
  }, [workoutHistory]);

  const formatRecentDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const diffTime = today.getTime() - date.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return language === 'es' ? 'Hoy' : 'Today';
    if (diffDays === 1) return language === 'es' ? 'Ayer' : 'Yesterday';
    if (diffDays < 7) return language === 'es' ? `Hace ${diffDays} días` : `${diffDays} days ago`;
    return date.toLocaleDateString(language === 'es' ? 'es-ES' : 'en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="pt-24 px-4 md:px-8 pb-12 max-w-6xl mx-auto">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-green-500 text-white px-6 py-3 rounded-full mb-6">
          <Zap className="w-5 h-5" />
          <span>{language === 'es' ? '¡Bienvenido!' : 'Welcome!'}</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
          {language === 'es' ? 'Tu Viaje Fitness Comienza Aquí' : 'Your Fitness Journey Starts Here'}
        </h1>
        
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
          {quote}
        </p>
      </motion.div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {quickActions.map((action, index) => (
          <motion.button
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={action.action}
            className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1"
          >
            <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${action.color} mb-4 group-hover:scale-110 transition-transform`}>
              <action.icon className="w-8 h-8 text-white" />
            </div>
            <h3 className="mb-2 text-gray-900">{action.title}</h3>
            <p className="text-gray-600">{action.description}</p>
          </motion.button>
        ))}
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white"
        >
          <div className="flex justify-between items-start mb-2">
            <span className="text-blue-100">{language === 'es' ? 'Entrenamientos' : 'Workouts'}</span>
            <Dumbbell className="w-6 h-6 text-blue-200" />
          </div>
          <p className="text-3xl mb-1">{stats.monthWorkouts}</p>
          <p className="text-blue-100 text-sm">{language === 'es' ? 'Este mes' : 'This month'}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white"
        >
          <div className="flex justify-between items-start mb-2">
            <span className="text-green-100">{language === 'es' ? 'Racha' : 'Streak'}</span>
            <Trophy className="w-6 h-6 text-green-200" />
          </div>
          <p className="text-3xl mb-1">{stats.streak} {language === 'es' ? 'días' : 'days'}</p>
          <p className="text-green-100 text-sm">{language === 'es' ? '¡Sigue así!' : 'Keep it up!'}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white"
        >
          <div className="flex justify-between items-start mb-2">
            <span className="text-orange-100">{language === 'es' ? 'Calorías' : 'Calories'}</span>
            <Zap className="w-6 h-6 text-orange-200" />
          </div>
          <p className="text-3xl mb-1">{stats.weeklyCalories.toLocaleString()}</p>
          <p className="text-orange-100 text-sm">{language === 'es' ? 'Esta semana' : 'This week'}</p>
        </motion.div>
      </div>

      {/* Recent Activity */}
      {recentActivities.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12"
        >
          <h2 className="text-2xl mb-6 text-gray-900">
            {language === 'es' ? 'Actividad Reciente' : 'Recent Activity'}
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            {recentActivities.map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                className="bg-white rounded-xl p-4 shadow-md border-l-4 border-blue-500"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-500">{formatRecentDate(activity.date)}</span>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                    {Math.round((activity.completedExercises / activity.totalExercises) * 100)}%
                  </span>
                </div>
                <h3 className="mb-1 text-gray-900">{activity.day}</h3>
                <p className="text-sm text-gray-600">
                  {activity.completedExercises}/{activity.totalExercises} {language === 'es' ? 'ejercicios' : 'exercises'}
                </p>
                <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                  <span>⏱️ {activity.duration} min</span>
                  <span>🔥 {activity.calories} kcal</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}