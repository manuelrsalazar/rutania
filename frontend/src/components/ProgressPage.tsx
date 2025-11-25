import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Award, Calendar, Zap, ChevronLeft, ChevronRight, BarChart3, Dumbbell } from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { WorkoutSession } from '../App';
import { Button } from './ui/button';

interface ProgressPageProps {
  language: 'es' | 'en';
  workoutHistory: WorkoutSession[];
}

type ViewMode = 'week' | 'month' | 'all';

export function ProgressPage({ language, workoutHistory }: ProgressPageProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('week');
  const [weekOffset, setWeekOffset] = useState(0);
  const [monthOffset, setMonthOffset] = useState(0);

  // Obtener rango de fechas según el modo
  const getDateRange = () => {
    const today = new Date();
    let startDate: Date;
    let endDate: Date;

    if (viewMode === 'week') {
      const monday = new Date(today);
      monday.setDate(today.getDate() - today.getDay() + 1 + (weekOffset * 7));
      startDate = new Date(monday);
      endDate = new Date(monday);
      endDate.setDate(monday.getDate() + 6);
    } else if (viewMode === 'month') {
      startDate = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);
      endDate = new Date(today.getFullYear(), today.getMonth() + monthOffset + 1, 0);
    } else {
      // All time
      if (workoutHistory.length > 0) {
        const dates = workoutHistory.map(w => new Date(w.date));
        startDate = new Date(Math.min(...dates.map(d => d.getTime())));
        endDate = new Date(Math.max(...dates.map(d => d.getTime())));
      } else {
        startDate = new Date();
        endDate = new Date();
      }
    }

    return { startDate, endDate };
  };

  const { startDate, endDate } = getDateRange();

  // Filtrar historial por rango de fechas
  const filteredHistory = useMemo(() => {
    return workoutHistory.filter(session => {
      const sessionDate = new Date(session.date);
      return sessionDate >= startDate && sessionDate <= endDate;
    });
  }, [workoutHistory, startDate, endDate]);

  // Calcular estadísticas
  const stats = useMemo(() => {
    const totalSessions = filteredHistory.length;
    const totalExercises = filteredHistory.reduce((sum, s) => sum + s.totalExercises, 0);
    const completedExercises = filteredHistory.reduce((sum, s) => sum + s.completedExercises, 0);
    const totalCalories = filteredHistory.reduce((sum, s) => sum + s.calories, 0);
    const totalMinutes = filteredHistory.reduce((sum, s) => sum + s.duration, 0);
    
    // Calcular racha
    const sortedDates = [...new Set(filteredHistory.map(s => s.date))].sort();
    let currentStreak = 0;
    let maxStreak = 0;
    let lastDate: Date | null = null;

    sortedDates.forEach(dateStr => {
      const date = new Date(dateStr);
      if (lastDate) {
        const diffDays = Math.floor((date.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
        if (diffDays === 1) {
          currentStreak++;
        } else {
          maxStreak = Math.max(maxStreak, currentStreak);
          currentStreak = 1;
        }
      } else {
        currentStreak = 1;
      }
      lastDate = date;
    });
    maxStreak = Math.max(maxStreak, currentStreak);

    // Días únicos de entrenamiento
    const uniqueDays = new Set(filteredHistory.map(s => s.date)).size;

    return {
      totalSessions,
      totalExercises,
      completedExercises,
      completionRate: totalExercises > 0 ? Math.round((completedExercises / totalExercises) * 100) : 0,
      totalCalories,
      totalMinutes,
      streak: maxStreak,
      activeDays: uniqueDays
    };
  }, [filteredHistory]);

  // Datos para el gráfico de barras (por día de la semana)
  const weeklyBarData = useMemo(() => {
    const daysEs = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
    const daysEn = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const days = language === 'es' ? daysEs : daysEn;

    return days.map((day, index) => {
      const sessionsForDay = filteredHistory.filter(session => {
        const date = new Date(session.date);
        const dayOfWeek = date.getDay();
        const adjustedDay = dayOfWeek === 0 ? 6 : dayOfWeek - 1; // Ajustar para que lunes sea 0
        return adjustedDay === index;
      });

      const completed = sessionsForDay.reduce((sum, s) => sum + s.completedExercises, 0);
      const total = sessionsForDay.reduce((sum, s) => sum + s.totalExercises, 0);

      return {
        day,
        completed,
        total,
        sessions: sessionsForDay.length
      };
    });
  }, [filteredHistory, language]);

  // Datos para el gráfico de línea (progreso diario)
  const dailyLineData = useMemo(() => {
    const dateMap = new Map<string, { completed: number; total: number; calories: number }>();
    
    filteredHistory.forEach(session => {
      const existing = dateMap.get(session.date);
      if (existing) {
        existing.completed += session.completedExercises;
        existing.total += session.totalExercises;
        existing.calories += session.calories;
      } else {
        dateMap.set(session.date, {
          completed: session.completedExercises,
          total: session.totalExercises,
          calories: session.calories
        });
      }
    });

    return Array.from(dateMap.entries())
      .map(([date, data]) => ({
        date: new Date(date).toLocaleDateString(language === 'es' ? 'es-ES' : 'en-US', { month: 'short', day: 'numeric' }),
        completionRate: data.total > 0 ? Math.round((data.completed / data.total) * 100) : 0,
        calories: data.calories
      }))
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [filteredHistory, language]);

  // Datos para el gráfico circular
  const pieData = [
    { 
      name: language === 'es' ? 'Completados' : 'Completed', 
      value: stats.completedExercises, 
      color: '#10b981' 
    },
    { 
      name: language === 'es' ? 'Pendientes' : 'Pending', 
      value: stats.totalExercises - stats.completedExercises, 
      color: '#e5e7eb' 
    }
  ];

  const formatDateRange = () => {
    const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
    const locale = language === 'es' ? 'es-ES' : 'en-US';
    
    if (viewMode === 'all') {
      return language === 'es' ? 'Todo el tiempo' : 'All time';
    }
    
    return `${startDate.toLocaleDateString(locale, options)} - ${endDate.toLocaleDateString(locale, options)}`;
  };

  const handlePrevious = () => {
    if (viewMode === 'week') {
      setWeekOffset(weekOffset - 1);
    } else if (viewMode === 'month') {
      setMonthOffset(monthOffset - 1);
    }
  };

  const handleNext = () => {
    if (viewMode === 'week') {
      setWeekOffset(weekOffset + 1);
    } else if (viewMode === 'month') {
      setMonthOffset(monthOffset + 1);
    }
  };

  const handleViewModeChange = (mode: ViewMode) => {
    setViewMode(mode);
    setWeekOffset(0);
    setMonthOffset(0);
  };

  return (
    <div className="pt-24 px-4 md:px-8 pb-12 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-green-500 text-white px-6 py-3 rounded-full mb-6">
          <TrendingUp className="w-5 h-5" />
          <span>{language === 'es' ? 'Tu progreso' : 'Your progress'}</span>
        </div>
        <h1 className="text-3xl md:text-4xl mb-4 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
          {language === 'es' ? 'Análisis de Progreso' : 'Progress Analysis'}
        </h1>
      </motion.div>

      {/* Period Selector */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-lg p-6 mb-8"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div className="flex gap-2">
            <Button
              onClick={() => handleViewModeChange('week')}
              variant={viewMode === 'week' ? 'default' : 'outline'}
              size="sm"
              className={viewMode === 'week' ? 'bg-gradient-to-r from-blue-500 to-green-500' : ''}
            >
              {language === 'es' ? 'Semana' : 'Week'}
            </Button>
            <Button
              onClick={() => handleViewModeChange('month')}
              variant={viewMode === 'month' ? 'default' : 'outline'}
              size="sm"
              className={viewMode === 'month' ? 'bg-gradient-to-r from-blue-500 to-green-500' : ''}
            >
              {language === 'es' ? 'Mes' : 'Month'}
            </Button>
            <Button
              onClick={() => handleViewModeChange('all')}
              variant={viewMode === 'all' ? 'default' : 'outline'}
              size="sm"
              className={viewMode === 'all' ? 'bg-gradient-to-r from-blue-500 to-green-500' : ''}
            >
              {language === 'es' ? 'Todo' : 'All'}
            </Button>
          </div>

          {viewMode !== 'all' && (
            <div className="flex items-center gap-4">
              <Button onClick={handlePrevious} variant="outline" size="sm">
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <span className="text-gray-700 min-w-[200px] text-center">{formatDateRange()}</span>
              <Button onClick={handleNext} variant="outline" size="sm">
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>

        {viewMode === 'all' && (
          <p className="text-center text-gray-600">{formatDateRange()}</p>
        )}
      </motion.div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-6 shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-xl bg-gradient-to-br from-green-500 to-green-600">
              <Award className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl text-gray-900">{stats.completionRate}%</span>
          </div>
          <p className="text-gray-600 mb-2">{language === 'es' ? 'Completados' : 'Completed'}</p>
          <p className="text-2xl text-gray-900">{stats.completedExercises}/{stats.totalExercises}</p>
          <div className="mt-4 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-green-500 to-green-600 transition-all duration-300"
              style={{ width: `${stats.completionRate}%` }}
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-6 shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl text-gray-900">{stats.activeDays}</span>
          </div>
          <p className="text-gray-600 mb-2">{language === 'es' ? 'Días activos' : 'Active days'}</p>
          <p className="text-lg text-gray-700">{language === 'es' ? 'Racha:' : 'Streak:'} {stats.streak}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-6 shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600">
              <Zap className="w-6 h-6 text-white" />
            </div>
          </div>
          <p className="text-gray-600 mb-2">{language === 'es' ? 'Calorías quemadas' : 'Calories burned'}</p>
          <p className="text-2xl text-gray-900">{stats.totalCalories.toLocaleString()}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl p-6 shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
          </div>
          <p className="text-gray-600 mb-2">{language === 'es' ? 'Tiempo total' : 'Total time'}</p>
          <p className="text-2xl text-gray-900">{Math.floor(stats.totalMinutes / 60)}h {stats.totalMinutes % 60}m</p>
        </motion.div>
      </div>

      {filteredHistory.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-12 text-center shadow-lg"
        >
          <Dumbbell className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <h3 className="mb-2 text-gray-900">
            {language === 'es' ? 'No hay datos para este período' : 'No data for this period'}
          </h3>
          <p className="text-gray-600">
            {language === 'es' 
              ? 'Completa y guarda tus rutinas para ver tu progreso aquí' 
              : 'Complete and save your routines to see your progress here'}
          </p>
        </motion.div>
      ) : (
        <>
          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            {/* Bar Chart */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-2xl p-6 shadow-lg"
            >
              <h3 className="mb-6 flex items-center gap-2 text-gray-900">
                <Calendar className="w-5 h-5 text-blue-500" />
                {language === 'es' ? 'Ejercicios por Día' : 'Exercises per Day'}
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={weeklyBarData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="day" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      padding: '8px'
                    }}
                  />
                  <Bar dataKey="completed" fill="#10b981" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="total" fill="#e5e7eb" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Pie Chart */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-white rounded-2xl p-6 shadow-lg"
            >
              <h3 className="mb-6 flex items-center gap-2 text-gray-900">
                <Award className="w-5 h-5 text-green-500" />
                {language === 'es' ? 'Tasa de Completitud' : 'Completion Rate'}
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </motion.div>
          </div>

          {/* Line Chart */}
          {dailyLineData.length > 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="bg-white rounded-2xl p-6 shadow-lg mb-6"
            >
              <h3 className="mb-6 flex items-center gap-2 text-gray-900">
                <TrendingUp className="w-5 h-5 text-purple-500" />
                {language === 'es' ? 'Tendencia de Completitud' : 'Completion Trend'}
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={dailyLineData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="date" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      padding: '8px'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="completionRate" 
                    stroke="#8b5cf6" 
                    strokeWidth={3}
                    dot={{ fill: '#8b5cf6', r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>
          )}

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-gradient-to-r from-blue-500 to-green-500 rounded-2xl p-6 text-white"
          >
            <h3 className="mb-4 flex items-center gap-2">
              <Award className="w-6 h-6" />
              {language === 'es' ? 'Logros del Período' : 'Period Achievements'}
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <p className="text-2xl mb-1">🔥</p>
                <p className="mb-1">{language === 'es' ? `Racha de ${stats.streak} días` : `${stats.streak}-day streak`}</p>
                <p className="text-sm text-blue-100">
                  {language === 'es' ? 'Días consecutivos' : 'Consecutive days'}
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <p className="text-2xl mb-1">💪</p>
                <p className="mb-1">{stats.completedExercises} {language === 'es' ? 'ejercicios' : 'exercises'}</p>
                <p className="text-sm text-blue-100">
                  {language === 'es' ? 'Completados' : 'Completed'}
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <p className="text-2xl mb-1">⭐</p>
                <p className="mb-1">{stats.completionRate}%</p>
                <p className="text-sm text-blue-100">
                  {language === 'es' ? 'Tasa de éxito' : 'Success rate'}
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </div>
  );
}