import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  Trophy, Flame, Target, BookOpen, GraduationCap, 
  PlayCircle, LogOut, Globe, Bell, CheckCircle, 
  Award, Sparkles, User, Calendar, ArrowRight, 
  Clock, Check, Lock, ChevronRight 
} from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();
  
  // AppContext values safely destructuring
  const { xp, streak, completedLessons, reminderTime, saveReminder } = useApp();
  
  // Dashboard Core Local States
  const [selectedLang, setSelectedLang] = useState(null);
  const [localTime, setLocalTime] = useState(reminderTime || "08:00");
  const [showSuccess, setShowSuccess] = useState(false);
  
  // Fallback configuration if context hasn't loaded a user name structure yet
  const [userName, setUserName] = useState("Explorer");

  useEffect(() => {
    // Attempting to pluck name from context or localStorage if available
    const storedName = localStorage.getItem('userName');
    if (storedName) setUserName(storedName);
  }, []);

  const languages = [
    { id: 'es', name: 'Spanish', flag: '🇪🇸', greeting: '¡Hola' },
    { id: 'fr', name: 'French', flag: '🇫🇷', greeting: 'Bonjour' },
    { id: 'de', name: 'German', flag: '🇩🇪', greeting: 'Hallo' },
    { id: 'ja', name: 'Japanese', flag: '🇯🇵', greeting: 'Konnichiwa' },
  ];

  // Logic Calculations for Statistics
  const todaysXp = xp > 50 ? 50 : xp; // Calculate today's yield slice
  const nextLevelXp = 200;
  const progressToNextLevel = Math.min(100, Math.round((xp / nextLevelXp) * 100));

  // Syllabus progress completion math
  const syllabusPercentage = Math.round((completedLessons.length / 4) * 100);

  const handleReminderSubmit = (e) => {
    e.preventDefault();
    saveReminder(localTime);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 pb-24 antialiased font-sans transition-all duration-300">
      
      {/* 1. Global Navigation Bar */}
      <nav className="bg-slate-950 border-b border-slate-800 sticky top-0 z-50 px-8 lg:px-12 py-5 flex justify-between items-center shadow-sm">
        <div className="flex items-center space-x-3 text-white font-bold text-2xl tracking-tight">
          <div className="bg-emerald-500 text-slate-950 p-2 rounded-xl shadow-xs">
            <GraduationCap className="w-6 h-6" />
          </div>
          <span>Lingo<span className="text-emerald-400">Sprint</span></span>
        </div>
        
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2 bg-slate-900 px-4 py-2 rounded-xl text-sm font-semibold text-slate-300 border border-slate-800">
            <User className="w-4 h-4 text-emerald-400" />
            <span>{userName}</span>
          </div>
          <button 
            onClick={() => { localStorage.clear(); window.location.reload(); }} 
            className="p-2.5 text-slate-400 hover:text-rose-400 hover:bg-slate-900 rounded-xl transition-all duration-200"
            title="Sign Out"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </nav>

      {/* Main Structural Framework Layout Container */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Left Side Two-Column Workspace Core */}
        <div className="lg:col-span-2 space-y-10">
          
          {/* 2. Hero Section */}
          <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-white border border-slate-800 rounded-3xl p-8 lg:p-10 shadow-xl relative overflow-hidden transition-all duration-300">
            <div className="absolute right-0 bottom-0 w-72 h-72 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-widest bg-emerald-500/10 text-emerald-400 px-3 py-1.5 rounded-full border border-emerald-500/20">
                  Daily Motivation
                </span>
                <h1 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                  {selectedLang ? `${selectedLang.greeting}, ${userName}!` : `Welcome Back, ${userName}!`}
                </h1>
                <p className="text-slate-400 text-base max-w-xl leading-relaxed">
                  "Consistency breeds mastery. Small daily steps will build down your linguistic fluency matrix over time."
                </p>
              </div>
              
              <button 
                onClick={() => selectedLang ? navigate('/lesson') : null}
                disabled={!selectedLang}
                className={`px-6 py-3.5 rounded-xl font-bold text-sm shadow-sm flex items-center space-x-2 transition-all duration-200 group ${
                  selectedLang 
                    ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400 cursor-pointer hover:scale-[1.02]' 
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                }`}
              >
                <span>Continue Learning</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* 3. Metric Row Grid Statistics Blocks */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Streak card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between hover:shadow-md transition-all duration-200">
              <div className="flex justify-between items-start">
                <span className="text-slate-400 font-bold text-xs uppercase tracking-wider">Current Streak</span>
                <div className="p-2 rounded-lg bg-amber-50 text-amber-500"><Flame className="w-5 h-5 fill-amber-500 stroke-none" /></div>
              </div>
              <div className="mt-4">
                <span className="text-3xl font-extrabold text-slate-900 tracking-tight">{streak}</span>
                <span className="text-xs text-slate-500 font-bold ml-1">Days Active</span>
              </div>
            </div>

            {/* Total XP with Progress Bar nested inside */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between hover:shadow-md transition-all duration-200">
              <div className="flex justify-between items-start">
                <span className="text-slate-400 font-bold text-xs uppercase tracking-wider">Total Metrics</span>
                <div className="p-2 rounded-lg bg-emerald-50 text-emerald-500"><Trophy className="w-5 h-5" /></div>
              </div>
              <div className="mt-2">
                <div className="text-2xl font-extrabold text-slate-900 tracking-tight">{xp} XP</div>
                <div className="mt-2">
                  <div className="flex justify-between text-[10px] text-slate-400 mb-1 font-semibold">
                    <span>Next Level</span>
                    <span>{progressToNextLevel}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-emerald-500 h-1.5 transition-all duration-500" style={{ width: `${progressToNextLevel}%` }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Today's XP metric card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between hover:shadow-md transition-all duration-200">
              <div className="flex justify-between items-start">
                <span className="text-slate-400 font-bold text-xs uppercase tracking-wider">Today's Yield</span>
                <div className="p-2 rounded-lg bg-blue-50 text-blue-500"><Sparkles className="w-5 h-5" /></div>
              </div>
              <div className="mt-4">
                <span className="text-3xl font-extrabold text-slate-900 tracking-tight">{todaysXp}</span>
                <span className="text-slate-500 font-bold text-xs ml-1">/ 50 XP</span>
              </div>
            </div>

            {/* Tier Levels metric card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between hover:shadow-md transition-all duration-200">
              <div className="flex justify-between items-start">
                <span className="text-slate-400 font-bold text-xs uppercase tracking-wider">Skill Classification</span>
                <div className="p-2 rounded-lg bg-purple-50 text-purple-500"><Target className="w-5 h-5" /></div>
              </div>
              <div className="mt-4">
                <span className="text-2xl font-extrabold text-slate-900 tracking-tight">{xp >= 200 ? 'Tier 5' : 'Tier 1'}</span>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">
                  {xp >= 200 ? 'Intermediate' : 'Beginner'}
                </div>
              </div>
            </div>

          </div>

          {/* 4. Language Selection Block */}
          <div>
            <div className="flex items-center space-x-2 text-slate-400 font-bold text-xs uppercase tracking-wider mb-4">
              <Globe className="w-4 h-4" />
              <span>Select Core Language Module</span>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {languages.map((lang) => (
                <button
                  key={lang.id}
                  onClick={() => { setSelectedLang(lang); localStorage.setItem('userLanguage', lang.id); }}
                  className={`p-6 rounded-2xl border text-left transition-all duration-200 flex items-center space-x-4 font-bold relative overflow-hidden group ${
                    selectedLang?.id === lang.id
                      ? 'border-emerald-500 bg-white text-slate-900 shadow-md ring-2 ring-emerald-500/10 scale-[1.02]'
                      : 'border-slate-200 bg-white hover:border-slate-300 text-slate-600 hover:text-slate-900 hover:scale-[1.01] shadow-xs'
                  }`}
                >
                  <span className="text-3xl filter drop-shadow-sm">{lang.flag}</span>
                  <div className="flex flex-col">
                    <span className="text-sm tracking-wide">{lang.name}</span>
                    {selectedLang?.id === lang.id && (
                      <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider mt-0.5">Active</span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 5. Dynamic Material Hub Panels */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Module Card One */}
            <div className="bg-white p-6 lg:p-8 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between hover:shadow-md transition-all duration-200 group">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h3 className="font-extrabold text-slate-900 text-lg group-hover:text-emerald-600 transition-colors">Vocabulary Decks</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Master context terms running alongside high-fidelity natural articulation engines.
                </p>
              </div>
              <button 
                onClick={() => navigate('/lesson')} 
                disabled={!selectedLang}
                className={`w-full mt-6 py-3.5 rounded-xl text-sm font-bold transition-all duration-200 inline-flex items-center justify-center space-x-2 ${
                  selectedLang 
                    ? 'bg-slate-900 text-white hover:bg-slate-800 cursor-pointer shadow-sm' 
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none'
                }`}
              >
                <PlayCircle className="w-4 h-4" />
                <span>{selectedLang ? `Start ${selectedLang.name} Deck` : 'Select Track First'}</span>
              </button>
            </div>

            {/* Module Card Two */}
            <div className="bg-white p-6 lg:p-8 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between hover:shadow-md transition-all duration-200 group">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center border border-purple-100">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="font-extrabold text-slate-900 text-lg group-hover:text-purple-600 transition-colors">Evaluation Checkpoints</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Verify translation parameter retention against systemic comprehension metrics.
                </p>
              </div>
              <button 
                onClick={() => navigate('/quiz')} 
                disabled={!selectedLang}
                className={`w-full mt-6 py-3.5 rounded-xl text-sm font-bold transition-all duration-200 inline-flex items-center justify-center space-x-2 ${
                  selectedLang 
                    ? 'bg-slate-900 text-white hover:bg-slate-800 cursor-pointer shadow-sm' 
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none'
                }`}
              >
                <Target className="w-4 h-4" />
                <span>{selectedLang ? `Launch ${selectedLang.name} Exam` : 'Select Track First'}</span>
              </button>
            </div>

          </div>

          {/* 6. Recent Activity Log Layout Section */}
          <div className="bg-white p-6 lg:p-8 rounded-3xl border border-slate-200 shadow-xs">
            <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-6 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-emerald-500" />
              <span>Recent Activity History</span>
            </h3>
            
            <div className="divide-y divide-slate-100">
              <div className="py-3 flex justify-between items-center text-sm">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                  <span className="font-semibold text-slate-800">Completed Alphabet Evaluation Deck</span>
                </div>
                <span className="text-xs text-slate-400 font-medium">2 hours ago</span>
              </div>
              <div className="py-3 flex justify-between items-center text-sm">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                  <span className="font-semibold text-slate-800">Maintained Daily Streak Target Block</span>
                </div>
                <span className="text-xs text-slate-400 font-medium">1 day ago</span>
              </div>
              <div className="py-3 flex justify-between items-center text-sm">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 rounded-full bg-slate-300"></div>
                  <span className="font-semibold text-slate-600">Registered profile with LingoSprint Core</span>
                </div>
                <span className="text-xs text-slate-400 font-medium">3 days ago</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Sidebar Utility Column Block */}
        <div className="space-y-10">
          
          {/* 7. Today's Goal & Circular Progress Vector Widget */}
          <div className="bg-white p-6 lg:p-8 rounded-3xl border border-slate-200 shadow-xs flex flex-col items-center justify-between">
            <div className="w-full text-left">
              <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-4 flex items-center gap-2">
                <Target className="w-4 h-4 text-emerald-500" />
                <span>Today's Activity Target</span>
              </h3>
            </div>

            {/* Circular Ring Progress Vector */}
            <div className="relative w-36 h-36 flex items-center justify-center my-4">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" stroke="#F1F5F9" strokeWidth="8" fill="transparent" />
                <circle cx="50" cy="50" r="40" stroke="#10B981" strokeWidth="8" fill="transparent"
                        strokeDasharray={251.2}
                        strokeDashoffset={251.2 - (251.2 * Math.min(100, (todaysXp / 50) * 100)) / 100}
                        className="transition-all duration-700 ease-out" />
              </svg>
              <div className="absolute text-center">
                <span className="text-3xl font-black text-slate-900">{Math.round((todaysXp / 50) * 100)}%</span>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Completed</p>
              </div>
            </div>

            <p className="text-center text-xs text-slate-500 font-medium px-4 mt-2">
              Earn <span className="font-bold text-slate-800">{Math.max(0, 50 - todaysXp)} more XP</span> today to secure your streak preservation token.
            </p>
          </div>

          {/* 8. Improved Syllabus Tracking Progress Bar */}
          <div className="bg-white p-6 lg:p-8 rounded-3xl border border-slate-200 shadow-xs">
            <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-5 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-500" />
              <span>Syllabus Tracking Logs</span>
            </h3>
            
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-500 uppercase tracking-wider">
                <span>Material Status</span>
                <span className="text-emerald-600 font-extrabold">{syllabusPercentage}% Done</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-4 overflow-hidden border border-slate-200/50 p-0.5">
                <div className="bg-emerald-500 h-3 rounded-full transition-all duration-500 ease-out" style={{ width: `${syllabusPercentage}%` }}></div>
              </div>
              <p className="text-[11px] font-semibold text-slate-400 text-right uppercase tracking-wider pt-1">
                {completedLessons.length} of 4 core syllabi modules verified
              </p>
            </div>
          </div>

          {/* 9. Word of the Day & Upcoming Module Splitter Block */}
          <div className="bg-white p-6 lg:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-6">
            <div>
              <span className="text-[10px] font-bold uppercase bg-amber-50 text-amber-700 px-2 py-1 rounded-md border border-amber-200">
                Word of the Day
              </span>
              <h4 className="text-xl font-black text-slate-900 mt-3 tracking-tight">Vitesse</h4>
              <p className="text-xs text-slate-400 font-semibold italic mt-0.5">Noun • French / Speed</p>
              <p className="text-slate-500 text-sm mt-2 leading-relaxed">
                "LingoSprint parameters maximize vocabulary speed vectors through direct visual reinforcement layouts."
              </p>
            </div>
            
            <hr className="border-slate-100" />
            
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> Upcoming Checkpoint
              </h4>
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/60 flex justify-between items-center">
                <div>
                  <h5 className="text-xs font-bold text-slate-800">Dynamic Phrase Composition</h5>
                  <p className="text-[11px] text-slate-400 font-medium mt-0.5">Requires Level 1 Verification</p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </div>
            </div>
          </div>

          {/* 10. Achievements Progression / Timeline Block */}
          <div className="bg-white p-6 lg:p-8 rounded-3xl border border-slate-200 shadow-xs">
            <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-6 flex items-center gap-2">
              <Award className="w-4 h-4 text-emerald-500" />
              <span>Milestone Ledger Progression</span>
            </h3>
            
            <div className="space-y-6 relative before:absolute before:bottom-2 before:top-2 before:left-4 before:w-0.5 before:bg-slate-100">
              
              {/* Node 1: Unlocked */}
              <div className="flex items-start space-x-4 relative z-10">
                <div className="w-8 h-8 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center font-bold text-sm shadow-xs border-2 border-white">
                  <Check className="w-4 h-4 stroke-[3]" />
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/60 flex-1">
                  <span className="text-sm block">🚀</span>
                  <h4 className="text-xs font-bold text-slate-800 mt-0.5">Account Active Initiated</h4>
                  <p className="text-[10px] text-slate-400 font-medium">Unlocked automatically at entry register</p>
                </div>
              </div>

              {/* Node 2: Conditional Unlocked/Locked */}
              <div className="flex items-start space-x-4 relative z-10">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm border-2 border-white shadow-xs transition-colors ${
                  xp >= 50 ? 'bg-emerald-500 text-slate-950' : 'bg-slate-200 text-slate-400'
                }`}>
                  {xp >= 50 ? <Check className="w-4 h-4 stroke-[3]" /> : <Lock className="w-3.5 h-3.5" />}
                </div>
                <div className={`p-3 rounded-xl border flex-1 transition-all ${
                  xp >= 50 ? 'bg-slate-50 border-slate-200/60' : 'bg-white border-dashed border-slate-200 opacity-60'
                }`}>
                  <span className="text-sm block">🔥</span>
                  <h4 className="text-xs font-bold text-slate-800 mt-0.5">Conversationalist Node</h4>
                  <p className="text-[10px] text-slate-400 font-medium">Requires accumulator threshold of 50 XP</p>
                </div>
              </div>

              {/* Node 3: Locked */}
              <div className="flex items-start space-x-4 relative z-10">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm border-2 border-white shadow-xs transition-colors ${
                  xp >= 100 ? 'bg-emerald-500 text-slate-950' : 'bg-slate-200 text-slate-400'
                }`}>
                  {xp >= 100 ? <Check className="w-4 h-4 stroke-[3]" /> : <Lock className="w-3.5 h-3.5" />}
                </div>
                <div className={`p-3 rounded-xl border flex-1 transition-all ${
                  xp >= 100 ? 'bg-slate-50 border-slate-200/60' : 'bg-white border-dashed border-slate-200 opacity-60'
                }`}>
                  <span className="text-sm block">👑</span>
                  <h4 className="text-xs font-bold text-slate-800 mt-0.5">Fluency Mastery Core</h4>
                  <p className="text-[10px] text-slate-400 font-medium">Requires accumulator threshold of 100 XP</p>
                </div>
              </div>

            </div>
          </div>

          {/* 11. Improved Routine Reminder Box (Strict Clean White Background, Emerald Button) */}
          <div className="bg-white p-6 lg:p-8 rounded-3xl border border-slate-200 shadow-xs transition-all duration-200">
            <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-2 flex items-center gap-2">
              <Bell className="w-4 h-4 text-emerald-500" />
              <span>Routine Alert Systems</span>
            </h3>
            <p className="text-slate-500 text-xs mb-5 leading-relaxed font-semibold">
              Establish internal timeline settings to lock down target daily reminder scripts.
            </p>
            
            <form onSubmit={handleReminderSubmit} className="space-y-4">
              <div className="relative">
                <input 
                  type="time" 
                  value={localTime} 
                  onChange={(e) => setLocalTime(e.target.value)} 
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-base font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all cursor-pointer" 
                />
              </div>
              
              <button 
                type="submit" 
                className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl text-xs font-bold shadow-xs transition-all tracking-wider uppercase hover:scale-[1.01]"
              >
                Save Configuration
              </button>
            </form>

            {/* Success Notification Box */}
            {showSuccess && (
              <div className="mt-4 text-center text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 p-3 rounded-xl animate-fade-in transition-all">
                Alert configuration synchronized successfully! ⏰
              </div>
            )}
            
            {!showSuccess && reminderTime && (
              <div className="mt-4 text-center text-xs font-bold text-slate-600 bg-slate-50 border border-slate-200 p-3 rounded-xl">
                Armed Schedule Target: <span className="underline font-black text-emerald-600">{reminderTime}</span>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}