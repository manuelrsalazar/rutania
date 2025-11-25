import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { User, Mail, Scale, Ruler, Calendar, Target, TrendingUp, Edit2, Save } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { WorkoutSession } from '../App';

interface ProfilePageProps {
  language: 'es' | 'en';
  userProfile: any;
  setUserProfile: (profile: any) => void;
  workoutHistory: WorkoutSession[];
}

export function ProfilePage({ language, userProfile, setUserProfile, workoutHistory }: ProfilePageProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(userProfile);

  // Calcular estadísticas reales
  const stats = useMemo(() => {
    const now = new Date();
    const thisMonth = workoutHistory.filter(session => {
      const sessionDate = new Date(session.date);
      return sessionDate.getMonth() === now.getMonth() && 
             sessionDate.getFullYear() === now.getFullYear();
    });

    // Calcular días únicos
    const uniqueDays = new Set(workoutHistory.map(s => s.date)).size;

    // Calcular calorías totales
    const totalCalories = workoutHistory.reduce((sum, s) => sum + s.calories, 0);

    return {
      workouts: thisMonth.length,
      activeDays: uniqueDays,
      calories: totalCalories
    };
  }, [workoutHistory]);

  const handleSave = () => {
    setUserProfile(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(userProfile);
    setIsEditing(false);
  };

  return (
    <div className="pt-24 px-4 md:px-8 pb-12 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-green-500 text-white px-6 py-3 rounded-full mb-6">
          <User className="w-5 h-5" />
          <span>{language === 'es' ? 'Tu información' : 'Your information'}</span>
        </div>
        <h1 className="text-3xl md:text-4xl mb-4 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
          {language === 'es' ? 'Mi Perfil' : 'My Profile'}
        </h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl shadow-xl overflow-hidden"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-green-500 p-8 text-white text-center">
          <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <User className="w-12 h-12" />
          </div>
          <h2 className="mb-1">{formData.name}</h2>
          <p className="text-blue-100">{formData.email}</p>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-gray-900">{language === 'es' ? 'Información Personal' : 'Personal Information'}</h3>
            {!isEditing ? (
              <Button
                onClick={() => setIsEditing(true)}
                variant="outline"
                className="flex items-center gap-2"
              >
                <Edit2 className="w-4 h-4" />
                {language === 'es' ? 'Editar' : 'Edit'}
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button
                  onClick={handleCancel}
                  variant="outline"
                >
                  {language === 'es' ? 'Cancelar' : 'Cancel'}
                </Button>
                <Button
                  onClick={handleSave}
                  className="bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {language === 'es' ? 'Guardar' : 'Save'}
                </Button>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="flex items-center gap-2 text-gray-700">
                  <User className="w-4 h-4 text-blue-500" />
                  {language === 'es' ? 'Nombre' : 'Name'}
                </Label>
                {isEditing ? (
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                ) : (
                  <p className="p-3 bg-gray-50 rounded-lg text-gray-900">{formData.name}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2 text-gray-700">
                  <Mail className="w-4 h-4 text-green-500" />
                  {language === 'es' ? 'Email' : 'Email'}
                </Label>
                {isEditing ? (
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                ) : (
                  <p className="p-3 bg-gray-50 rounded-lg text-gray-900">{formData.email}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2 text-gray-700">
                  <Scale className="w-4 h-4 text-blue-500" />
                  {language === 'es' ? 'Peso (kg)' : 'Weight (kg)'}
                </Label>
                {isEditing ? (
                  <Input
                    type="number"
                    value={formData.weight}
                    onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                  />
                ) : (
                  <p className="p-3 bg-gray-50 rounded-lg text-gray-900">{formData.weight} kg</p>
                )}
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2 text-gray-700">
                  <Ruler className="w-4 h-4 text-green-500" />
                  {language === 'es' ? 'Altura (cm)' : 'Height (cm)'}
                </Label>
                {isEditing ? (
                  <Input
                    type="number"
                    value={formData.height}
                    onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                  />
                ) : (
                  <p className="p-3 bg-gray-50 rounded-lg text-gray-900">{formData.height} cm</p>
                )}
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2 text-gray-700">
                  <Calendar className="w-4 h-4 text-orange-500" />
                  {language === 'es' ? 'Edad' : 'Age'}
                </Label>
                {isEditing ? (
                  <Input
                    type="number"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  />
                ) : (
                  <p className="p-3 bg-gray-50 rounded-lg text-gray-900">{formData.age} {language === 'es' ? 'años' : 'years'}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2 text-gray-700">
                  <TrendingUp className="w-4 h-4 text-purple-500" />
                  {language === 'es' ? 'Nivel' : 'Level'}
                </Label>
                {isEditing ? (
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.level}
                    onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                  >
                    <option>{language === 'es' ? 'Principiante' : 'Beginner'}</option>
                    <option>{language === 'es' ? 'Intermedio' : 'Intermediate'}</option>
                    <option>{language === 'es' ? 'Avanzado' : 'Advanced'}</option>
                  </select>
                ) : (
                  <p className="p-3 bg-gray-50 rounded-lg text-gray-900">{formData.level}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-gray-700">
                <Target className="w-4 h-4 text-red-500" />
                {language === 'es' ? 'Objetivo' : 'Goal'}
              </Label>
              {isEditing ? (
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.goal}
                  onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                >
                  <option>{language === 'es' ? 'Pérdida de peso' : 'Weight loss'}</option>
                  <option>{language === 'es' ? 'Ganancia muscular' : 'Muscle gain'}</option>
                  <option>{language === 'es' ? 'Mantenimiento' : 'Maintenance'}</option>
                  <option>{language === 'es' ? 'Resistencia' : 'Endurance'}</option>
                </select>
              ) : (
                <p className="p-3 bg-gray-50 rounded-lg text-gray-900">{formData.goal}</p>
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <h3 className="mb-4 text-gray-900">{language === 'es' ? 'Estadísticas' : 'Statistics'}</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
                <p className="text-2xl mb-1 text-blue-600">{stats.workouts}</p>
                <p className="text-sm text-gray-600">{language === 'es' ? 'Entrenamientos' : 'Workouts'}</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
                <p className="text-2xl mb-1 text-green-600">{stats.activeDays}</p>
                <p className="text-sm text-gray-600">{language === 'es' ? 'Días activos' : 'Active days'}</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl">
                <p className="text-2xl mb-1 text-orange-600">{(stats.calories / 1000).toFixed(1)}k</p>
                <p className="text-sm text-gray-600">{language === 'es' ? 'Calorías' : 'Calories'}</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}