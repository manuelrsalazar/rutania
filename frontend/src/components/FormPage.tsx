import { useState } from 'react';
import { motion } from 'motion/react';
import { User, Scale, Ruler, Calendar, Target, TrendingUp, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface FormPageProps {
  onNavigate: (page: 'inicio' | 'formulario' | 'rutinas' | 'progreso' | 'perfil' | 'configuracion') => void;
  language: 'es' | 'en';
  userProfile: any;
  setUserProfile: (profile: any) => void;
}

export function FormPage({ onNavigate, language, userProfile, setUserProfile }: FormPageProps) {
  const [formData, setFormData] = useState({
    weight: userProfile.weight || '',
    height: userProfile.height || '',
    age: userProfile.age || '',
    goal: userProfile.goal || '',
    level: userProfile.level || ''
  });

  const goals = {
    es: ['Pérdida de peso', 'Ganancia muscular', 'Mantenimiento', 'Resistencia'],
    en: ['Weight loss', 'Muscle gain', 'Maintenance', 'Endurance']
  };

  const levels = {
    es: ['Principiante', 'Intermedio', 'Avanzado'],
    en: ['Beginner', 'Intermediate', 'Advanced']
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUserProfile({
      ...userProfile,
      weight: parseFloat(formData.weight),
      height: parseFloat(formData.height),
      age: parseInt(formData.age),
      goal: formData.goal,
      level: formData.level
    });
    onNavigate('rutinas');
  };

  return (
    <div className="pt-24 px-4 md:px-8 pb-12 max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-green-500 text-white px-6 py-3 rounded-full mb-6">
          <Sparkles className="w-5 h-5" />
          <span>{language === 'es' ? 'Personaliza tu rutina' : 'Customize your routine'}</span>
        </div>
        <h1 className="text-3xl md:text-4xl mb-4 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
          {language === 'es' ? 'Crear Nueva Rutina' : 'Create New Routine'}
        </h1>
        <p className="text-gray-600">
          {language === 'es' 
            ? 'Completa tus datos para generar una rutina adaptada a ti' 
            : 'Fill in your details to generate a routine tailored to you'}
        </p>
      </motion.div>

      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-xl p-8 space-y-6"
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Scale className="w-4 h-4 text-blue-500" />
              {language === 'es' ? 'Peso (kg)' : 'Weight (kg)'}
            </Label>
            <Input
              type="number"
              placeholder="70"
              value={formData.weight}
              onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Ruler className="w-4 h-4 text-green-500" />
              {language === 'es' ? 'Altura (cm)' : 'Height (cm)'}
            </Label>
            <Input
              type="number"
              placeholder="170"
              value={formData.height}
              onChange={(e) => setFormData({ ...formData, height: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-orange-500" />
              {language === 'es' ? 'Edad' : 'Age'}
            </Label>
            <Input
              type="number"
              placeholder="25"
              value={formData.age}
              onChange={(e) => setFormData({ ...formData, age: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-purple-500" />
              {language === 'es' ? 'Nivel' : 'Level'}
            </Label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.level}
              onChange={(e) => setFormData({ ...formData, level: e.target.value })}
              required
            >
              <option value="">{language === 'es' ? 'Selecciona...' : 'Select...'}</option>
              {levels[language].map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <Label className="flex items-center gap-2">
            <Target className="w-4 h-4 text-red-500" />
            {language === 'es' ? 'Objetivo' : 'Goal'}
          </Label>
          <select
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.goal}
            onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
            required
          >
            <option value="">{language === 'es' ? 'Selecciona tu objetivo...' : 'Select your goal...'}</option>
            {goals[language].map((goal) => (
              <option key={goal} value={goal}>
                {goal}
              </option>
            ))}
          </select>
        </div>

        <div className="pt-4">
          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white py-6 rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            <Sparkles className="w-5 h-5 mr-2" />
            {language === 'es' ? 'Generar Rutina' : 'Generate Routine'}
          </Button>
        </div>
      </motion.form>
    </div>
  );
}
