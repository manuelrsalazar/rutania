import { useState } from 'react';
import { motion } from 'motion/react';
import { Dumbbell, Mail, Lock, User, Eye, EyeOff, Zap } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { toast } from 'sonner@2.0.3';

interface LoginPageProps {
  onLogin: (user: { email: string; name: string; password: string }) => void;
  language: 'es' | 'en';
}

export function LoginPage({ onLogin, language }: LoginPageProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (isLogin) {
      // Login
      const users = JSON.parse(localStorage.getItem('fitnessUsers') || '[]');
      const user = users.find((u: any) => u.email === formData.email && u.password === formData.password);

      if (user) {
        onLogin(user);
        toast.success(
          language === 'es' ? '¡Bienvenido de nuevo!' : 'Welcome back!',
          {
            description: language === 'es' ? `Hola ${user.name}` : `Hi ${user.name}`
          }
        );
      } else {
        toast.error(
          language === 'es' ? 'Credenciales incorrectas' : 'Invalid credentials',
          {
            description: language === 'es' ? 'Email o contraseña incorrectos' : 'Incorrect email or password'
          }
        );
      }
    } else {
      // Register
      if (formData.password !== formData.confirmPassword) {
        toast.error(
          language === 'es' ? 'Las contraseñas no coinciden' : 'Passwords do not match'
        );
        return;
      }

      if (formData.password.length < 6) {
        toast.error(
          language === 'es' ? 'La contraseña debe tener al menos 6 caracteres' : 'Password must be at least 6 characters'
        );
        return;
      }

      const users = JSON.parse(localStorage.getItem('fitnessUsers') || '[]');
      
      if (users.find((u: any) => u.email === formData.email)) {
        toast.error(
          language === 'es' ? 'Este email ya está registrado' : 'This email is already registered'
        );
        return;
      }

      const newUser = {
        name: formData.name,
        email: formData.email,
        password: formData.password
      };

      users.push(newUser);
      localStorage.setItem('fitnessUsers', JSON.stringify(users));
      
      onLogin(newUser);
      toast.success(
        language === 'es' ? '¡Cuenta creada exitosamente!' : 'Account created successfully!',
        {
          description: language === 'es' ? 'Bienvenido a FitnessPro' : 'Welcome to FitnessPro'
        }
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* Logo & Title */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-green-500 rounded-3xl mb-4 shadow-xl"
          >
            <Dumbbell className="w-10 h-10 text-white" />
          </motion.div>
          <h1 className="text-4xl mb-2 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
            FitnessPro
          </h1>
          <p className="text-gray-600">
            {language === 'es' ? 'Tu entrenador personal' : 'Your personal trainer'}
          </p>
        </div>

        {/* Login/Register Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl shadow-2xl overflow-hidden"
        >
          {/* Tabs */}
          <div className="grid grid-cols-2 gap-0 bg-gray-100 p-1">
            <button
              onClick={() => setIsLogin(true)}
              className={`py-3 rounded-2xl transition-all ${
                isLogin
                  ? 'bg-white text-gray-900 shadow-md'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {language === 'es' ? 'Iniciar Sesión' : 'Login'}
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`py-3 rounded-2xl transition-all ${
                !isLogin
                  ? 'bg-white text-gray-900 shadow-md'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {language === 'es' ? 'Registrarse' : 'Sign Up'}
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-8">
            <motion.div
              key={isLogin ? 'login' : 'register'}
              initial={{ opacity: 0, x: isLogin ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-5"
            >
              {!isLogin && (
                <div className="space-y-2">
                  <Label className="flex items-center gap-2 text-gray-700">
                    <User className="w-4 h-4 text-blue-500" />
                    {language === 'es' ? 'Nombre' : 'Name'}
                  </Label>
                  <Input
                    type="text"
                    placeholder={language === 'es' ? 'Tu nombre' : 'Your name'}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required={!isLogin}
                    className="h-12"
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label className="flex items-center gap-2 text-gray-700">
                  <Mail className="w-4 h-4 text-green-500" />
                  {language === 'es' ? 'Email' : 'Email'}
                </Label>
                <Input
                  type="email"
                  placeholder={language === 'es' ? 'tu@email.com' : 'your@email.com'}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="h-12"
                />
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2 text-gray-700">
                  <Lock className="w-4 h-4 text-orange-500" />
                  {language === 'es' ? 'Contraseña' : 'Password'}
                </Label>
                <div className="relative">
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                    className="h-12 pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {!isLogin && (
                <div className="space-y-2">
                  <Label className="flex items-center gap-2 text-gray-700">
                    <Lock className="w-4 h-4 text-purple-500" />
                    {language === 'es' ? 'Confirmar Contraseña' : 'Confirm Password'}
                  </Label>
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    required={!isLogin}
                    className="h-12"
                  />
                </div>
              )}

              <Button
                type="submit"
                className="w-full h-12 bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white shadow-lg hover:shadow-xl transition-all mt-6"
              >
                <Zap className="w-5 h-5 mr-2" />
                {isLogin
                  ? language === 'es' ? 'Entrar' : 'Login'
                  : language === 'es' ? 'Crear Cuenta' : 'Create Account'}
              </Button>
            </motion.div>
          </form>

          {/* Footer */}
          <div className="px-8 pb-8">
            <div className="pt-6 border-t border-gray-200 text-center">
              <p className="text-sm text-gray-500">
                {isLogin ? (
                  <>
                    {language === 'es' ? '¿No tienes cuenta? ' : "Don't have an account? "}
                    <button
                      onClick={() => setIsLogin(false)}
                      className="text-blue-600 hover:text-blue-700 font-medium"
                    >
                      {language === 'es' ? 'Regístrate' : 'Sign up'}
                    </button>
                  </>
                ) : (
                  <>
                    {language === 'es' ? '¿Ya tienes cuenta? ' : 'Already have an account? '}
                    <button
                      onClick={() => setIsLogin(true)}
                      className="text-blue-600 hover:text-blue-700 font-medium"
                    >
                      {language === 'es' ? 'Inicia sesión' : 'Login'}
                    </button>
                  </>
                )}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Demo Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-center"
        >
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm">
            <Zap className="w-4 h-4" />
            <span>
              {language === 'es' 
                ? 'Crea una cuenta o usa: demo@fitness.com / demo123' 
                : 'Create an account or use: demo@fitness.com / demo123'}
            </span>
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 grid grid-cols-3 gap-4"
        >
          {[
            { icon: '💪', text: language === 'es' ? 'Rutinas' : 'Routines' },
            { icon: '📊', text: language === 'es' ? 'Progreso' : 'Progress' },
            { icon: '🎯', text: language === 'es' ? 'Objetivos' : 'Goals' }
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 text-center shadow-md"
            >
              <span className="text-2xl mb-2 block">{feature.icon}</span>
              <p className="text-sm text-gray-700">{feature.text}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
