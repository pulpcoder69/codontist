/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Home, 
  BookOpen, 
  FileText, 
  BrainCircuit, 
  School, 
  MessageSquare,
  Menu,
  X,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Views
import HomeView from './components/HomeView';
import ResourceView from './components/ResourceView';
import ExamView from './components/ExamView';
import QuizView from './components/QuizView';
import CollegeView from './components/CollegeView';
import DentoBotView from './components/DentoBotView';

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'books', label: 'Books & Notes', icon: BookOpen },
    { id: 'pyqs', label: 'Past Papers', icon: FileText },
    { id: 'quizzes', label: 'Quiz Module', icon: BrainCircuit },
    { id: 'colleges', label: 'College Info', icon: School },
    { id: 'bot', label: 'AI DentoBot', icon: MessageSquare },
  ];

  const renderView = () => {
    switch (currentView) {
      case 'home': return <HomeView onNavigate={setCurrentView} />;
      case 'books': return <ResourceView />;
      case 'pyqs': return <ExamView />;
      case 'quizzes': return <QuizView />;
      case 'colleges': return <CollegeView />;
      case 'bot': return <DentoBotView />;
      default: return <HomeView onNavigate={setCurrentView} />;
    }
  };

  const currentLabel = navItems.find(i => i.id === currentView)?.label || 'Codontist';

  return (
    <div className="min-h-screen flex bg-slate-50 font-sans">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-[220px] bg-[#0D9488] text-white sticky top-0 h-screen shrink-0">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
            <Plus className="text-white w-5 h-5 rotate-45" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">Codontist</h1>
        </div>

        <nav className="flex-1 mt-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`w-full flex items-center gap-3 px-6 py-4 transition-all text-sm font-semibold relative ${
                currentView === item.id 
                ? 'bg-[#134E4A]' 
                : 'hover:bg-[#14B8A6] text-teal-50'
              }`}
            >
              {currentView === item.id && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#5EEAD4]" />
              )}
              <item.icon className={`w-4 h-4 ${currentView === item.id ? 'text-[#5EEAD4]' : 'opacity-70'}`} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-6 text-[10px] opacity-60">
          © 2026 Dental Nepal EdTech
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#F8FAFC]">
        <header className="h-16 bg-white border-b border-[#E2E8F0] sticky top-0 z-50 px-6 flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-4 lg:hidden">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 bg-slate-100 rounded-lg text-slate-600 hover:text-teal-600"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-bold text-teal-700 tracking-tight">Codontist</h1>
          </div>
          
          <div className="hidden lg:flex items-center gap-2">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              Portal / <span className="text-teal-600">{currentLabel}</span>
            </p>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:block text-right">
              <p className="text-xs font-bold text-slate-800">Sumit Sharma</p>
              <p className="text-[10px] text-teal-600 font-bold uppercase">BDS 3rd Year • IOM</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-black border-2 border-teal-200 shadow-sm">
              SS
            </div>
          </div>
        </header>

        <div className="p-6 md:p-10 max-w-7xl mx-auto w-full flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </div>

        <footer className="p-8 border-t border-slate-200 text-center">
          <p className="text-xs text-slate-400 font-medium">
            © 2026 Codontist Nepal. Built with ❤️ for dental excellence.
          </p>
        </footer>
      </main>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 lg:hidden"
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              className="fixed top-0 left-0 bottom-0 w-72 bg-[#0D9488] text-white z-50 p-6 flex flex-col lg:hidden"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                    <Plus className="text-white w-5 h-5 rotate-45" />
                  </div>
                  <h1 className="text-xl font-bold tracking-tight">Codontist</h1>
                </div>
                <button onClick={() => setIsSidebarOpen(false)} className="p-2 hover:bg-white/10 rounded-lg">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="space-y-1">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentView(item.id);
                      setIsSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-4 rounded-xl transition-all font-bold text-sm ${
                      currentView === item.id 
                      ? 'bg-[#134E4A] text-white' 
                      : 'text-teal-50 hover:bg-[#14B8A6]'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    {item.label}
                  </button>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
