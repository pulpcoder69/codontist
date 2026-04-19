/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Card, Badge } from './Common';
import { motion } from 'motion/react';
import { 
  BookOpen, 
  GraduationCap, 
  BrainCircuit, 
  School, 
  MessageSquareText, 
  ArrowRight,
  TrendingUp,
  Clock
} from 'lucide-react';

interface HomeViewProps {
  onNavigate: (view: string) => void;
}

export default function HomeView({ onNavigate }: HomeViewProps) {
  const quickStats = [
    { label: 'Books Available', value: '120+', icon: BookOpen, color: 'text-teal-600' },
    { label: 'Past Papers', value: '450+', icon: GraduationCap, color: 'text-rose-600' },
    { label: 'Quiz Questions', value: '2500+', icon: BrainCircuit, color: 'text-blue-600' },
    { label: 'Active Learners', value: '800+', icon: TrendingUp, color: 'text-amber-600' },
  ];

  const features = [
    { id: 'books', name: 'Digital Library', desc: 'Clinical textbooks & handwritten notes.', icon: BookOpen, accent: 'teal' },
    { id: 'pyqs', name: 'Exam Archive', desc: 'PYQs from TU, KU, BPKIHS & PAHS.', icon: GraduationCap, accent: 'rose' },
    { id: 'quizzes', name: 'MCQ Practice', desc: 'Daily quizzes with instant explanations.', icon: BrainCircuit, accent: 'blue' },
    { id: 'colleges', name: 'Colleges Info', desc: 'Database of 15+ dental colleges in Nepal.', icon: School, accent: 'amber' },
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-900 px-8 py-16 md:px-16 md:py-24">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-teal-500/20 to-transparent pointer-events-none" />
        <div className="relative z-10 max-w-2xl">
          <Badge variant="teal">Welcome to Codontist</Badge>
          <h1 className="text-4xl md:text-6xl font-black text-white mt-4 mb-6 leading-[1.1]">
            Empowering Nepal's <span className="text-teal-400">Future Dentists.</span>
          </h1>
          <p className="text-lg text-slate-300 mb-10 leading-relaxed">
            Personalized learning portal designed exclusively for BDS students. 
            Access past papers, dental textbooks, and AI-powered tutoring in one place.
          </p>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => onNavigate('bot')}
              className="px-8 py-4 bg-teal-500 hover:bg-teal-400 text-slate-900 font-bold rounded-xl transition-all flex items-center gap-2 shadow-lg shadow-teal-500/20"
            >
              Consult DentoBot
              <MessageSquareText className="w-5 h-5" />
            </button>
            <button 
              onClick={() => onNavigate('books')}
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-all backdrop-blur-sm border border-white/10"
            >
              Explore Library
            </button>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {quickStats.map((stat, i) => (
          <Card key={i} className="p-6 text-center">
            <stat.icon className={`w-6 h-6 mx-auto mb-2 ${stat.color}`} />
            <p className="text-2xl font-black text-slate-900">{stat.value}</p>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">{stat.label}</p>
          </Card>
        ))}
      </div>

      {/* Features Grid */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Learning Pillars</h2>
            <p className="text-slate-500 text-sm">Everything you need to excel in your dental journey.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.id}
              whileHover={{ y: -5 }}
              onClick={() => onNavigate(f.id)}
              className="group cursor-pointer"
            >
              <Card className="h-full p-6 transition-all group-hover:border-teal-500 group-hover:shadow-md">
                <div className={`w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-teal-50 transition-colors`}>
                  <f.icon className="w-6 h-6 text-slate-400 group-hover:text-teal-600" />
                </div>
                <h4 className="font-bold text-slate-900 group-hover:text-teal-600 transition-colors mb-2 text-lg">{f.name}</h4>
                <p className="text-sm text-slate-500 leading-relaxed mb-6">
                  {f.desc}
                </p>
                <div className="flex items-center gap-2 text-xs font-bold text-teal-600 uppercase tracking-wider">
                  Learn More <ArrowRight className="w-4 h-4" />
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Recent Updates Placeholder */}
      <section className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
        <div className="flex items-center gap-2 text-teal-600 mb-4">
          <Clock className="w-5 h-5" />
          <span className="font-bold uppercase tracking-wider text-xs">Recently Uploaded</span>
        </div>
        <div className="space-y-4">
          {[
            'TU 2023 BDS III Year Oral Microbiology Papers',
            'Pedodontics Notes by Dr. Sharma (Updated)',
            'New Quiz Module: Prosthodontics Intermediate level'
          ].map((update, i) => (
            <div key={i} className="flex items-center justify-between p-4 bg-white rounded-xl border border-slate-200 hover:border-teal-300 transition-all cursor-pointer group">
              <p className="text-sm font-semibold text-slate-700">{update}</p>
              <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-teal-500 transition-all" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
