import { useState, useEffect } from 'react';
import { Menu, X, Home, User, Dumbbell, TrendingUp, Settings, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner@2.0.3';
import { LoginPage } from './components/LoginPage';
import { HomePage } from './components/HomePage';
import { FormPage } from './components/FormPage';
import { RoutinesPage } from './components/RoutinesPage';
import { ProgressPage } from './components/ProgressPage';
import { ProfilePage } from './components/ProfilePage';
import { SettingsPage } from './components/SettingsPage';

type Page = 'inicio' | 'formulario' | 'rutinas' | 'progreso' | 'perfil' | 'configuracion';

export interface WorkoutSession {
  date: string;
  day: string;
  exercises: {
    name: string;
    sets: string;
    completed: boolean;
  }[];
  totalExercises: number;
  completedExercises: number;
  duration: number;
  calories: number;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('inicio');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [language, setLanguage] = useState<'es' | 'en'>('es');
  
  // Sistema de autenticación
  const [currentUser, setCurrentUser] = useState<{ email: string; name: string; password: string } | null>(() => {
    const saved = localStorage.getItem('currentUser');
    
    // Inicializar usuario demo si no existe
    const users = JSON.parse(localStorage.getItem('fitnessUsers') || '[]');
    if (!users.find((u: any) => u.email === 'demo@fitness.com')) {
      users.push({
        name: 'Demo User',
        email: 'demo@fitness.com',
        password: 'demo123'
      });
      localStorage.setItem('fitnessUsers', JSON.stringify(users));
    }
    
    return saved ? JSON.parse(saved) : null;
  });

  const [userProfile, setUserProfile] = useState(() => {
    if (currentUser) {
      const saved = localStorage.getItem(`userProfile_${currentUser.email}`);
      return saved ? JSON.parse(saved) : {
        name: currentUser.name,
        email: currentUser.email,
        weight: 70,
        height: 170,
        age: 25,
        goal: language === 'es' ? 'Pérdida de peso' : 'Weight loss',
        level: language === 'es' ? 'Intermedio' : 'Intermediate'
      };
    }
    return {
      name: 'Usuario Fitness',
      email: 'usuario@fitness.com',
      weight: 70,
      height: 170,
      age: 25,
      goal: 'Pérdida de peso',
      level: 'Intermedio'
    };
  });

  // Sistema de progreso con localStorage (por usuario)
  const [workoutHistory, setWorkoutHistory] = useState<WorkoutSession[]>(() => {
    if (currentUser) {
      const saved = localStorage.getItem(`workoutHistory_${currentUser.email}`);
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  // Guardar usuario actual en localStorage
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('currentUser');
    }
  }, [currentUser]);

  // Guardar perfil de usuario
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(`userProfile_${currentUser.email}`, JSON.stringify(userProfile));
    }
  }, [userProfile, currentUser]);

  // Guardar en localStorage cuando cambie el historial
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(`workoutHistory_${currentUser.email}`, JSON.stringify(workoutHistory));
    }
  }, [workoutHistory, currentUser]);

  // Función de login
  const handleLogin = (user: { email: string; name: string; password: string }) => {
    setCurrentUser(user);
    
    // Cargar perfil del usuario
    const savedProfile = localStorage.getItem(`userProfile_${user.email}`);
    if (savedProfile) {
      setUserProfile(JSON.parse(savedProfile));
    } else {
      setUserProfile({
        name: user.name,
        email: user.email,
        weight: 70,
        height: 170,
        age: 25,
        goal: language === 'es' ? 'Pérdida de peso' : 'Weight loss',
        level: language === 'es' ? 'Intermedio' : 'Intermediate'
      });
    }

    // Cargar historial del usuario
    const savedHistory = localStorage.getItem(`workoutHistory_${user.email}`);
    if (savedHistory) {
      setWorkoutHistory(JSON.parse(savedHistory));
    } else {
      setWorkoutHistory([]);
    }
  };

  // Función de logout
  const handleLogout = () => {
    toast.info(
      language === 'es' ? 'Sesión cerrada' : 'Logged out',
      {
        description: language === 'es' ? `Hasta pronto, ${currentUser?.name}!` : `See you soon, ${currentUser?.name}!`
      }
    );
    setCurrentUser(null);
    setWorkoutHistory([]);
    setCurrentPage('inicio');
    setIsSidebarOpen(false);
  };

  // Si no hay usuario logueado, mostrar pantalla de login
  if (!currentUser) {
    return (
      <>
        <Toaster position="top-right" />
        <LoginPage onLogin={handleLogin} language={language} />
      </>
    );
  }

  // Función para guardar sesión de entrenamiento
  const saveWorkoutSession = (session: WorkoutSession) => {
    setWorkoutHistory(prev => {
      // Verificar si ya existe una sesión para esta fecha y día
      const existingIndex = prev.findIndex(
        s => s.date === session.date && s.day === session.day
      );
      
      if (existingIndex !== -1) {
        // Actualizar sesión existente
        const updated = [...prev];
        updated[existingIndex] = session;
        return updated;
      } else {
        // Agregar nueva sesión
        return [...prev, session];
      }
    });
  };

  // Función para obtener datos de una fecha específica
  const getWorkoutByDate = (date: string, day: string) => {
    return workoutHistory.find(
      session => session.date === date && session.day === day
    );
  };

  const menuItems = [
    { id: 'inicio' as Page, icon: Home, label: language === 'es' ? 'Inicio' : 'Home', badge: null },
    { id: 'perfil' as Page, icon: User, label: language === 'es' ? 'Perfil' : 'Profile', badge: null },
    { id: 'rutinas' as Page, icon: Dumbbell, label: language === 'es' ? 'Rutinas' : 'Routines', badge: null },
    { id: 'progreso' as Page, icon: TrendingUp, label: language === 'es' ? 'Progreso' : 'Progress', badge: workoutHistory.length > 0 ? workoutHistory.length : null },
    { id: 'configuracion' as Page, icon: Settings, label: language === 'es' ? 'Configuración' : 'Settings', badge: null },
  ];

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
    setIsSidebarOpen(false);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'inicio':
        return <HomePage key={workoutHistory.length} onNavigate={handleNavigate} language={language} workoutHistory={workoutHistory} />;
      case 'formulario':
        return <FormPage onNavigate={handleNavigate} language={language} userProfile={userProfile} setUserProfile={setUserProfile} />;
      case 'rutinas':
        return <RoutinesPage key={workoutHistory.length} language={language} saveWorkoutSession={saveWorkoutSession} getWorkoutByDate={getWorkoutByDate} />;
      case 'progreso':
        return <ProgressPage key={workoutHistory.length} language={language} workoutHistory={workoutHistory} />;
      case 'perfil':
        return <ProfilePage key={workoutHistory.length} language={language} userProfile={userProfile} setUserProfile={setUserProfile} workoutHistory={workoutHistory} />;
      case 'configuracion':
        return <SettingsPage language={language} setLanguage={setLanguage} theme={theme} setTheme={setTheme} />;
      default:
        return <HomePage key={workoutHistory.length} onNavigate={handleNavigate} language={language} workoutHistory={workoutHistory} />;
    }
  };

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gradient-to-br from-blue-50 via-white to-green-50'}`}>
      <Toaster position="top-right" />
      {/* Menu Button */}
      <button
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className={`fixed top-4 left-4 z-50 p-3 rounded-lg ${
          theme === 'dark' ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-50'
        } shadow-lg transition-colors`}
      >
        {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/50 z-40"
            />

            {/* Sidebar Menu */}
            <motion.div
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={`fixed top-0 left-0 h-full w-72 z-40 shadow-2xl ${
                theme === 'dark' ? 'bg-gray-800' : 'bg-white'
              }`}
            >
              <div className="p-6">
                <div className="flex items-center gap-3 mb-8 mt-12">
                  <div className="p-3 bg-gradient-to-br from-blue-500 to-green-500 rounded-lg">
                    <Dumbbell className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="font-semibold">FitnessPro</h2>
                    <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                      {language === 'es' ? 'Tu entrenador personal' : 'Your personal trainer'}
                    </p>
                  </div>
                </div>

                <nav className="space-y-2">
                  {menuItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleNavigate(item.id)}
                      className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all ${
                        currentPage === item.id
                          ? theme === 'dark'
                            ? 'bg-blue-600 text-white'
                            : 'bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-md'
                          : theme === 'dark'
                          ? 'hover:bg-gray-700 text-gray-300'
                          : 'hover:bg-gray-100 text-gray-700'
                      }`}
                    >
                      <item.icon className="w-5 h-5" />
                      <span>{item.label}</span>
                      {item.badge !== null && (
                        <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                          theme === 'dark' ? 'bg-gray-700 text-gray-300' : 'bg-gray-200 text-gray-700'
                        }`}>
                          {item.badge}
                        </span>
                      )}
                    </button>
                  ))}

                  <div className={`border-t ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'} my-4`} />

                  <button
                    onClick={handleLogout}
                    className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all ${
                      theme === 'dark'
                        ? 'hover:bg-red-900/30 text-red-400'
                        : 'hover:bg-red-50 text-red-600'
                    }`}
                  >
                    <LogOut className="w-5 h-5" />
                    <span>{language === 'es' ? 'Cerrar sesión' : 'Logout'}</span>
                  </button>
                </nav>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <motion.div
        key={currentPage}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="min-h-screen"
      >
        {renderPage()}
      </motion.div>
    </div>
  );
}