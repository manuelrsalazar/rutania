import { motion } from 'motion/react';
import { Settings, Globe, Moon, Sun, Bell, Shield, HelpCircle } from 'lucide-react';
import { Switch } from './ui/switch';
import { Label } from './ui/label';

interface SettingsPageProps {
  language: 'es' | 'en';
  setLanguage: (lang: 'es' | 'en') => void;
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
}

export function SettingsPage({ language, setLanguage, theme, setTheme }: SettingsPageProps) {
  return (
    <div className="pt-24 px-4 md:px-8 pb-12 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-green-500 text-white px-6 py-3 rounded-full mb-6">
          <Settings className="w-5 h-5" />
          <span>{language === 'es' ? 'Personaliza tu experiencia' : 'Customize your experience'}</span>
        </div>
        <h1 className="text-3xl md:text-4xl mb-4 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
          {language === 'es' ? 'Configuración' : 'Settings'}
        </h1>
      </motion.div>

      <div className="space-y-6">
        {/* Appearance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-lg p-6`}
        >
          <h3 className="mb-6 flex items-center gap-2">
            {theme === 'dark' ? <Moon className="w-5 h-5 text-blue-400" /> : <Sun className="w-5 h-5 text-orange-500" />}
            {language === 'es' ? 'Apariencia' : 'Appearance'}
          </h3>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-600 rounded-xl">
              <div>
                <Label className="mb-1">{language === 'es' ? 'Tema Oscuro' : 'Dark Theme'}</Label>
                <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                  {language === 'es' ? 'Cambia entre modo claro y oscuro' : 'Switch between light and dark mode'}
                </p>
              </div>
              <Switch
                checked={theme === 'dark'}
                onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
              />
            </div>
          </div>
        </motion.div>

        {/* Language */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-lg p-6`}
        >
          <h3 className="mb-6 flex items-center gap-2">
            <Globe className="w-5 h-5 text-green-500" />
            {language === 'es' ? 'Idioma' : 'Language'}
          </h3>

          <div className="space-y-3">
            <button
              onClick={() => setLanguage('es')}
              className={`w-full p-4 rounded-xl text-left transition-all ${
                language === 'es'
                  ? 'bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-md'
                  : theme === 'dark'
                  ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className={language === 'es' ? 'text-white' : ''}>Español</p>
                  <p className={`text-sm ${language === 'es' ? 'text-blue-100' : theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                    Spanish
                  </p>
                </div>
                {language === 'es' && <span className="text-2xl">✓</span>}
              </div>
            </button>

            <button
              onClick={() => setLanguage('en')}
              className={`w-full p-4 rounded-xl text-left transition-all ${
                language === 'en'
                  ? 'bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-md'
                  : theme === 'dark'
                  ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className={language === 'en' ? 'text-white' : ''}>English</p>
                  <p className={`text-sm ${language === 'en' ? 'text-blue-100' : theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                    Inglés
                  </p>
                </div>
                {language === 'en' && <span className="text-2xl">✓</span>}
              </div>
            </button>
          </div>
        </motion.div>

        {/* Notifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-lg p-6`}
        >
          <h3 className="mb-6 flex items-center gap-2">
            <Bell className="w-5 h-5 text-blue-500" />
            {language === 'es' ? 'Notificaciones' : 'Notifications'}
          </h3>

          <div className="space-y-4">
            <div className={`flex items-center justify-between p-4 rounded-xl ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <div>
                <Label className="mb-1">{language === 'es' ? 'Recordatorios de Entrenamiento' : 'Workout Reminders'}</Label>
                <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                  {language === 'es' ? 'Recibe recordatorios diarios' : 'Receive daily reminders'}
                </p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className={`flex items-center justify-between p-4 rounded-xl ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <div>
                <Label className="mb-1">{language === 'es' ? 'Actualizaciones de Progreso' : 'Progress Updates'}</Label>
                <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                  {language === 'es' ? 'Notificaciones semanales de progreso' : 'Weekly progress notifications'}
                </p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className={`flex items-center justify-between p-4 rounded-xl ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <div>
                <Label className="mb-1">{language === 'es' ? 'Logros' : 'Achievements'}</Label>
                <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                  {language === 'es' ? 'Notificaciones de nuevos logros' : 'New achievement notifications'}
                </p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </motion.div>

        {/* Privacy & Help */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-lg p-6`}
        >
          <h3 className="mb-6 flex items-center gap-2">
            <Shield className="w-5 h-5 text-purple-500" />
            {language === 'es' ? 'Privacidad y Ayuda' : 'Privacy & Help'}
          </h3>

          <div className="space-y-3">
            <button className={`w-full p-4 rounded-xl text-left transition-all ${
              theme === 'dark' ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-50 hover:bg-gray-100'
            }`}>
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-purple-500" />
                <div>
                  <p>{language === 'es' ? 'Política de Privacidad' : 'Privacy Policy'}</p>
                  <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                    {language === 'es' ? 'Revisa cómo usamos tus datos' : 'Review how we use your data'}
                  </p>
                </div>
              </div>
            </button>

            <button className={`w-full p-4 rounded-xl text-left transition-all ${
              theme === 'dark' ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-50 hover:bg-gray-100'
            }`}>
              <div className="flex items-center gap-3">
                <HelpCircle className="w-5 h-5 text-blue-500" />
                <div>
                  <p>{language === 'es' ? 'Centro de Ayuda' : 'Help Center'}</p>
                  <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                    {language === 'es' ? 'Encuentra respuestas a tus preguntas' : 'Find answers to your questions'}
                  </p>
                </div>
              </div>
            </button>
          </div>
        </motion.div>

        {/* App Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className={`text-center p-6 rounded-2xl ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow-lg`}
        >
          <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}>
            FitnessPro v1.0.0
          </p>
          <p className={`text-sm ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>
            {language === 'es' ? '© 2025 Todos los derechos reservados' : '© 2025 All rights reserved'}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
