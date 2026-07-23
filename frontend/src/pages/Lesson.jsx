import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { getLessons } from '../services/api';
import { ArrowLeft, BookOpen, Award, Loader2, Sparkles } from 'lucide-react';

export default function Lesson() {
  const navigate = useNavigate();
  const { completeLesson } = useApp();
  const currentLangId = localStorage.getItem('userLanguage') || 'es';
  
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isCompleting, setIsCompleting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLesson = async () => {
      try {
        const langMap = { es: 'Spanish', fr: 'French', de: 'German', ja: 'Japanese' };
        const languageName = langMap[currentLangId] || 'French';
        
        const res = await getLessons(languageName);
        if (res.data && res.data.data && res.data.data.length > 0) {
          setLesson(res.data.data[0]);
        } else {
          setError(`No lesson data found for ${languageName}.`);
        }
      } catch (err) {
        console.error("Error fetching lesson:", err);
        setError("Failed to fetch lesson data.");
      } finally {
        setLoading(false);
      }
    };
    
    fetchLesson();
  }, [currentLangId]);

  const handleComplete = async () => {
    if (!lesson) return;
    setIsCompleting(true);
    try {
      await completeLesson(lesson._id);
    } catch (err) {
      console.error("Error completing lesson", err);
    } finally {
      setIsCompleting(false);
      navigate('/dashboard');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-500" />
      </div>
    );
  }

  if (error || !lesson) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 text-center">
        <button onClick={() => navigate('/dashboard')} className="inline-flex items-center space-x-2 text-slate-500 hover:text-slate-800 mb-8 font-medium transition">
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Dashboard</span>
        </button>
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-12">
          <Sparkles className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-slate-800 mb-2">Content Coming Soon</h2>
          <p className="text-slate-500">{error || "We are currently preparing the curriculum for this language."}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <button onClick={() => navigate('/dashboard')} className="inline-flex items-center space-x-2 text-slate-500 hover:text-slate-800 mb-8 font-medium transition">
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Dashboard</span>
      </button>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        {/* Header Area */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-8 text-white relative">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <BookOpen className="w-32 h-32" />
          </div>
          <div className="relative z-10">
            <span className="text-xs font-bold uppercase tracking-widest bg-white/20 px-3 py-1.5 rounded-full inline-block mb-4">
              Module {lesson.order}
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight mb-2">{lesson.title}</h1>
            <p className="text-emerald-50 font-medium">{lesson.description}</p>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-8 lg:p-12">
          <div className="prose prose-slate lg:prose-lg max-w-none text-slate-700 leading-relaxed mb-12">
            <p className="text-lg whitespace-pre-wrap">{lesson.content}</p>
          </div>

          <hr className="border-slate-100 mb-8" />

          <button 
            onClick={handleComplete} 
            disabled={isCompleting} 
            className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-70 text-white font-bold rounded-xl transition inline-flex items-center justify-center space-x-2 shadow-md shadow-emerald-100 group"
          >
            {isCompleting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Award className="w-5 h-5 group-hover:scale-110 transition-transform" />}
            <span>Complete Syllabus & Claim +50 XP</span>
          </button>
        </div>
      </div>
    </div>
  );
}