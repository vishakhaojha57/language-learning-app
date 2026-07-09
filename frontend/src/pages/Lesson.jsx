import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ArrowLeft, ChevronRight, HelpCircle, Award, Volume2, Sparkles } from 'lucide-react';

export default function Lesson() {
  const navigate = useNavigate();
  const { completeLesson } = useApp();
  const [step, setStep] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const currentLangId = localStorage.getItem('userLanguage') || 'es';

  const lessonDataPool = {
    es: [
      { target: "Hola", dynamic: "Hello", locale: "es-ES", notes: "Standard greeting usable at any hour." },
      { target: "Gracias", dynamic: "Thank you", locale: "es-ES", notes: "Add 'muchas' to express deep gratitude." },
      { target: "Buenos días", dynamic: "Good morning", locale: "es-ES", notes: "Common formal phrase used until noon." },
      { target: "Adiós", dynamic: "Goodbye", locale: "es-ES", notes: "Standard parting term used when leaving." }
    ],
    fr: [
      { target: "Bonjour", dynamic: "Hello / Good Morning", locale: "fr-FR", notes: "Primary universal daytime greeting across Europe." },
      { target: "Merci beaucoup", dynamic: "Thank you very much", locale: "fr-FR", notes: "Pronounced 'mair-see bo-koo'." },
      { target: "S'il vous plaît", dynamic: "Please", locale: "fr-FR", notes: "Formal method to request assistance politely." },
      { target: "Au revoir", dynamic: "Goodbye", locale: "fr-FR", notes: "Standard parting statement meaning 'until we meet again'." }
    ],
    de: [
      { target: "Hallo", dynamic: "Hello", locale: "de-DE", notes: "Friendly, casual statement standard throughout Germany." },
      { target: "Danke schön", dynamic: "Thank you kindly", locale: "de-DE", notes: "Polite and highly appreciated acknowledgement structure." },
      { target: "Guten Morgen", dynamic: "Good morning", locale: "de-DE", notes: "Used from early morning hours until approximately 10 AM." },
      { target: "Tschüss", dynamic: "Goodbye", locale: "de-DE", notes: "The absolute most common friendly casual parting phrase." }
    ],
    ja: [
      { target: "こんにちは", dynamic: "Hello / Good Afternoon", locale: "ja-JP", notes: "Standard flexible greeting used everywhere." },
      { target: "ありがとう", dynamic: "Thank you", locale: "ja-JP", notes: "Casual phrase used among family, peers, and friends." },
      { target: "すみません", dynamic: "Excuse me / Sorry", locale: "ja-JP", notes: "Crucial multi-purpose phrase for getting attention." },
      { target: "さようなら", dynamic: "Goodbye", locale: "ja-JP", notes: "Formal parting phrase used when leaving." }
    ]
  };

  const activeCards = lessonDataPool[currentLangId] || lessonDataPool['es'];
  const currentCard = activeCards[step];

  // Native Speech Synthesis Engine
  const handlePronounce = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel(); // Stop any pending speech
      const utterance = new SpeechSynthesisUtterance(currentCard.target);
      utterance.lang = currentCard.locale;
      utterance.rate = 0.85; // Slightly slowed down for clear learning comprehension

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    } else {
      alert("Text-to-speech is not supported in this browser session.");
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <button onClick={() => navigate('/dashboard')} className="inline-flex items-center space-x-2 text-slate-500 hover:text-slate-800 mb-8 font-medium transition">
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Dashboard</span>
      </button>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 text-center">
        <div className="w-full bg-slate-100 rounded-full h-2 mb-8">
          <div className="bg-emerald-500 h-2 rounded-full transition-all duration-300" style={{ width: `${((step + 1) / activeCards.length) * 100}%` }}></div>
        </div>

        <span className="text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full uppercase tracking-wider">
          Flashcard Set {step + 1} of {activeCards.length}
        </span>

        {/* Central Card Block */}
        <div className="my-10 p-10 bg-gradient-to-b from-slate-50 to-white border border-slate-100 rounded-2xl relative group">
          <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-2">{currentCard.target}</h2>
          <p className="text-xl font-medium text-indigo-600 mb-6">{currentCard.dynamic}</p>
          
          {/* Audio Playback Button Trigger */}
          <button 
            onClick={handlePronounce}
            className={`mx-auto p-4 rounded-full transition-all duration-200 flex items-center justify-center space-x-2 border shadow-sm ${
              isSpeaking 
                ? 'bg-violet-600 border-violet-600 text-white scale-95 ring-4 ring-violet-100' 
                : 'bg-white border-slate-200 text-slate-600 hover:text-violet-600 hover:border-violet-200 hover:shadow-md'
            }`}
          >
            <Volume2 className={`w-5 h-5 ${isSpeaking ? 'animate-bounce' : ''}`} />
            <span className="text-xs font-bold uppercase tracking-wider pr-1">Listen Accent</span>
          </button>
        </div>

        <div className="bg-slate-50 border border-slate-100 text-slate-600 rounded-xl p-4 text-left text-sm flex items-start space-x-3 mb-8">
          <HelpCircle className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
          <p className="leading-relaxed">{currentCard.notes}</p>
        </div>

        {step < activeCards.length - 1 ? (
          <button onClick={() => setStep(step + 1)} className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl transition inline-flex items-center justify-center space-x-2">
            <span>Next Expression</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        ) : (
          <button onClick={() => { completeLesson(currentLangId); navigate('/dashboard'); }} className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl transition inline-flex items-center justify-center space-x-2 shadow-md shadow-emerald-100">
            <Award className="w-5 h-5" />
            <span>Complete Syllabus & Claim +50 XP</span>
          </button>
        )}
      </div>
    </div>
  );
}