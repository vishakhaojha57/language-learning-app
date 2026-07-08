import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Trophy, Flame, Target, BookOpen, GraduationCap, PlayCircle, LogOut, Globe, Bell, CheckCircle, Award, Sparkles, User } from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();
  const { xp, streak, completedLessons, reminderTime, saveReminder } = useApp();
  const [selectedLang, setSelectedLang] = useState(null);
  const [localTime, setLocalTime] = useState(reminderTime);

  const languages = [
    { id: 'es', name: 'Spanish', flag: '🇪🇸', greeting: '¡Hola' },
    { id: 'fr', name: 'French', flag: '🇫🇷', greeting: 'Bonjour' },
    { id: 'de', name: 'German', flag: '🇩🇪', greeting: 'Hallo' },
    { id: 'ja', name: 'Japanese', flag: '🇯🇵', greeting: 'こんにちは (Konnichiwa' },
  ];

  return (
    <div className="min-h-screen bg-[#F4F7F9] text-slate-800 pb-16 antialiased font-sans">
      {/* Premium Top Navigation Bar */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200/60 sticky top-0 z-50 px-8 py-4 flex justify-between items-center shadow-xs">
        <div className="flex items-center space-x-2.5 text-[#1E3A5F] font-extrabold text-2xl tracking-tight">
          <div className="bg-[#1E3A5F] text-white p-1.5 rounded-xl">
            <GraduationCap className="w-6 h-6" />
          </div>
          <span>Lingo<span className="text-sky-600">Sprint</span></span>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-slate-100 px-3 py-1.5 rounded-full text-sm font-medium text-slate-600 border border-slate-200/40">
            <User className="w-4 h-4 text-slate-400" />
            <span>Explorer</span>
          </div>
          <button 
            onClick={() => { localStorage.clear(); window.location.reload(); }} 
            className="p-2.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all duration-200"
            title="Sign Out"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2-Column Content Main Deck */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Enhanced Modern Header Card Block (Clean English Default State) */}
          <div className="bg-gradient-to-r from-[#1E3A5F] to-[#2D5A88] text-white rounded-3xl p-8 shadow-md relative overflow-hidden">
            <div className="absolute right-0 top-0 translate-x-10 -translate-y-10 w-40 h-40 bg-white/5 rounded-full blur-xl pointer-events-none"></div>
            
            <div className="relative z-10">
              <span className="text-xs font-bold uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full text-sky-100">
                Workspace Track: {selectedLang ? selectedLang.name : 'English (Base)'}
              </span>
              <h1 className="text-3xl font-black mt-3 tracking-tight">
                {selectedLang ? `${selectedLang.greeting}, Explorer! ${selectedLang.flag}` : "Hello Explorer! 👋"}
              </h1>
              <p className="text-sky-100/80 text-sm mt-1.5 font-medium">
                {selectedLang ? (
                  <span>You are actively crushing your <span className="text-white font-bold underline decoration-sky-400 underline-offset-4">{selectedLang.name} Track</span>.</span>
                ) : (
                  "Your profile language is set to English. Select an interactive target language down below to generate your workspace modules."
                )}
              </p>
            </div>
          </div>

          {/* Clean Dashboard Numerical Metric Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col justify-between">
              <span className="text-slate-400 font-bold text-xs uppercase tracking-wider">Current Streak</span>
              <div className="flex items-baseline space-x-1 mt-2">
                <span className="text-2xl font-black text-slate-800">{streak}</span>
                <span className="text-xs text-slate-500 font-semibold">Days</span>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-100 flex items-center space-x-1 text-amber-600 font-bold text-xs">
                <Flame className="w-3.5 h-3.5 fill-amber-500 stroke-none" />
                <span>On Fire!</span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col justify-between">
              <span className="text-slate-400 font-bold text-xs uppercase tracking-wider">Total XP</span>
              <div className="flex items-baseline space-x-1 mt-2">
                <span className="text-2xl font-black text-slate-800">{xp}</span>
                <span className="text-xs text-slate-500 font-semibold">Points</span>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-100 flex items-center space-x-1 text-violet-600 font-bold text-xs">
                <Trophy className="w-3.5 h-3.5" />
                <span>Rank Rising</span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col justify-between">
              <span className="text-slate-400 font-bold text-xs uppercase tracking-wider">Skill Level</span>
              <div className="flex items-baseline space-x-1 mt-2">
                <span className="text-2xl font-black text-slate-800">{xp >= 200 ? '5' : '1'}</span>
                <span className="text-xs text-slate-500 font-semibold">Tier</span>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-100 flex items-center space-x-1 text-sky-600 font-bold text-xs">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{xp >= 200 ? 'Intermediate' : 'Beginner'}</span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col justify-between">
              <span className="text-slate-400 font-bold text-xs uppercase tracking-wider">Completed</span>
              <div className="flex items-baseline space-x-1 mt-2">
                <span className="text-2xl font-black text-slate-800">{completedLessons.length}</span>
                <span className="text-xs text-slate-500 font-semibold">/ 4 tracks</span>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-100 flex items-center space-x-1 text-emerald-600 font-bold text-xs">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>Verified</span>
              </div>
            </div>
          </div>

          {/* Unified Global Track Selection Line */}
          <div>
            <div className="flex items-center space-x-2 text-slate-400 font-bold text-xs uppercase tracking-wider mb-3">
              <Globe className="w-3.5 h-3.5" />
              <span>Select Core Language Module</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {languages.map((lang) => (
                <button
                  key={lang.id}
                  onClick={() => { setSelectedLang(lang); localStorage.setItem('userLanguage', lang.id); }}
                  className={`p-4 rounded-2xl border text-left transition-all duration-200 flex items-center space-x-3 font-bold ${
                    selectedLang?.id === lang.id
                      ? 'border-[#1E3A5F] bg-white text-[#1E3A5F] shadow-sm ring-2 ring-[#1E3A5F]/10 scale-[1.02]'
                      : 'border-slate-200 bg-white hover:border-slate-300 text-slate-600 hover:text-slate-800'
                  }`}
                >
                  <span className="text-2xl filter drop-shadow-sm">{lang.flag}</span>
                  <span className="text-sm">{lang.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Syllabi and Dynamic Material Hub */}
          <div>
            <div className="flex items-center space-x-2 text-slate-400 font-bold text-xs uppercase tracking-wider mb-4">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Available Dynamic Lessons</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              
              {/* Card One: Interactive Vocabulary */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-xs flex flex-col justify-between hover:shadow-md transition-all duration-200 group">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4 border border-emerald-100/50">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <h3 className="font-extrabold text-slate-800 text-base group-hover:text-[#1E3A5F] transition-colors">Vocal Expression Decks</h3>
                  <p className="text-slate-500 text-xs mt-1.5 mb-6 leading-relaxed">
                    Master essential vocabulary groupings with built-in native speech pronunciation audio engines.
                  </p>
                </div>
                <button 
                  onClick={() => navigate('/lesson')} 
                  disabled={!selectedLang}
                  className={`w-full py-3 text-white text-xs font-bold rounded-xl transition-all duration-200 inline-flex items-center justify-center space-x-1.5 shadow-sm ${
                    selectedLang ? 'bg-[#1E3A5F] hover:bg-[#152943] cursor-pointer' : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
                  }`}
                >
                  <PlayCircle className="w-4 h-4" />
                  <span>{selectedLang ? `Start ${selectedLang.name} Lesson` : 'Select Track First'}</span>
                </button>
              </div>

              {/* Card Two: Assessment Modules */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-xs flex flex-col justify-between hover:shadow-md transition-all duration-200 group">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 border border-indigo-100/50">
                    <Target className="w-5 h-5" />
                  </div>
                  <h3 className="font-extrabold text-slate-800 text-base group-hover:text-[#1E3A5F] transition-colors">Interactive Evaluation Checkpoints</h3>
                  <p className="text-slate-500 text-xs mt-1.5 mb-6 leading-relaxed">
                    Verify context memory retention values against custom evaluation multiple choice matrix fields.
                  </p>
                </div>
                <button 
                  onClick={() => navigate('/quiz')} 
                  disabled={!selectedLang}
                  className={`w-full py-3 text-white text-xs font-bold rounded-xl transition-all duration-200 inline-flex items-center justify-center space-x-1.5 shadow-sm ${
                    selectedLang ? 'bg-[#2D5A88] hover:bg-[#204266] cursor-pointer' : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
                  }`}
                >
                  <Target className="w-4 h-4" />
                  <span>{selectedLang ? `Launch ${selectedLang.name} Evaluation` : 'Select Track First'}</span>
                </button>
              </div>

            </div>
          </div>

        </div>

        {/* Sidebar Space Right Column Block */}
        <div className="space-y-6">
          
          {/* Progress Tracker Widget Box */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm">
            <h3 className="font-extrabold text-slate-800 text-sm mb-4 flex items-center gap-2">
              <Target className="w-4 h-4 text-[#1E3A5F]" />
              <span>Syllabus Percentage Tracker</span>
            </h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-[11px] font-bold text-slate-500 mb-1.5 uppercase tracking-wider">
                  <span>Course Material Completed</span>
                  <span className="text-[#1E3A5F]">{((completedLessons.length / 4) * 100)}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden border border-slate-200/30">
                  <div className="bg-gradient-to-r from-sky-500 to-[#1E3A5F] h-2.5 rounded-full transition-all duration-500 ease-out" style={{ width: `${(completedLessons.length / 4) * 100}%` }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Gamified Achievement Rewards Gallery Box */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm">
            <h3 className="font-extrabold text-slate-800 text-sm mb-3 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-500" />
              <span>Earned Milestone Badges</span>
            </h3>
            <div className="grid grid-cols-3 gap-2">
              <div className="text-center p-2.5 rounded-xl bg-slate-50 border border-slate-200/40" title="Joined System">
                <span className="text-xl filter drop-shadow-xs">🚀</span>
                <p className="text-[10px] font-bold text-slate-600 mt-1">Initiated</p>
              </div>
              <div className={`text-center p-2.5 rounded-xl border transition-all duration-300 ${xp >= 50 ? 'bg-amber-50 border-amber-200' : 'bg-slate-50 border-slate-100 opacity-30'}`} title="Achieved 50 XP">
                <span className="text-xl">🔥</span>
                <p className="text-[10px] font-bold text-slate-700 mt-1">Speaker</p>
              </div>
              <div className={`text-center p-2.5 rounded-xl border transition-all duration-300 ${xp >= 100 ? 'bg-sky-50 border-sky-200' : 'bg-slate-50 border-slate-100 opacity-30'}`} title="Achieved 100 XP">
                <span className="text-xl">👑</span>
                <p className="text-[10px] font-bold text-slate-700 mt-1">Mastery</p>
              </div>
            </div>
          </div>

          {/* Native Daily Routine Alarm Planner Box */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm">
            <h3 className="font-extrabold text-slate-800 text-sm mb-1.5 flex items-center gap-2">
              <Bell className="w-4 h-4 text-sky-600" />
              <span>Daily Practice Routine Alert</span>
            </h3>
            <p className="text-slate-500 text-[11px] mb-4 leading-relaxed font-medium">
              Establish your target alert hour setting parameters below to lock down streak tracking data scores.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); saveReminder(localTime); }} className="space-y-3">
              <input 
                type="time" 
                value={localTime} 
                onChange={(e) => setLocalTime(e.target.value)} 
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]/10 focus:border-[#1E3A5F] transition-all" 
              />
              <button type="submit" className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow-xs transition">
                Set Alert Parameters
              </button>
            </form>
            {reminderTime && (
              <div className="mt-3 text-center text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/60 p-2 rounded-xl">
                Routine Alarm Armed: <span className="underline font-black">{reminderTime}</span> ⏰
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}