import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ArrowLeft, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';

export default function Quiz() {
  const navigate = useNavigate();
  const { addXp } = useApp();
  const currentLangId = localStorage.getItem('userLanguage') || 'es';
  
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // Large Extended 3-Question Test Data Pools
  const languageQuizzes = {
    es: [
      { q: 'What is the correct Spanish translation for "The Bread"?', c: ['El pan', 'El agua', 'La leche', 'El queso'], a: 0, r: '"El pan" means bread.' },
      { q: 'Translate "Good morning":', c: ['Buenas noches', 'Hola', 'Buenos días', 'Adiós'], a: 2, r: '"Buenos días" is morning greeting.' },
      { q: 'What does "Gracias" mean?', c: ['Please', 'Thank you', 'Goodbye', 'You\'re welcome'], a: 1, r: '"Gracias" implies appreciation.' }
    ],
    fr: [
      { q: 'What is the correct French translation for "The Apple"?', c: ['Le chat', 'La pomme', 'Le pain', 'L\'eau'], a: 1, r: '"La pomme" means apple.' },
      { q: 'Translate "Please" (Formal):', c: ['Merci', 'Bonjour', 'S\'il vous plaît', 'Au revoir'], a: 2, r: '"S\'il vous plaît" is polite request form.' },
      { q: 'What does "Au revoir" mean?', c: ['Hello', 'Excuse me', 'Please', 'Goodbye'], a: 3, r: '"Au revoir" is standard goodbye.' }
    ],
    de: [
      { q: 'What is the German translation for "Thank you"?', c: ['Bitte', 'Hallo', 'Danke schön', 'Tschüss'], a: 2, r: '"Danke" translates directly to thanks.' },
      { q: 'Translate "Good morning":', c: ['Guten Morgen', 'Guten Abend', 'Hallo', 'Bitte'], a: 0, r: '"Guten Morgen" is morning greeting.' },
      { q: 'What does "Tschüss" mean?', c: ['Welcome', 'Goodbye', 'Hello', 'Please'], a: 1, r: '"Tschüss" is casual goodbye.' }
    ],
    ja: [
      { q: 'What does "さようなら (Sayounara)" mean?', c: ['Hello', 'Thank you', 'Please', 'Goodbye'], a: 3, r: 'It means goodbye.' },
      { q: 'Identify the translation for "Hello":', c: ['ありがとう', 'こんにちは', 'すみません', 'はい'], a: 1, r: '"こんにちは (Konnichiwa)" means hello.' },
      { q: 'What does "すみません (Sumimasen)" mean?', c: ['Goodbye', 'Excuse me', 'Thank you', 'Please'], a: 1, r: 'It is excuse me.' }
    ]
  };

  const activeQuestions = languageQuizzes[currentLangId] || languageQuizzes['es'];
  const currentQuestion = activeQuestions[currentQuestionIdx];

  const handleAnswerSubmit = () => {
    if (selected === currentQuestion.a) {
      setScore(score + 1);
      addXp(25); // +25 XP per correct choice
    }
    setSubmitted(true);
  };

  const handleNextStep = () => {
    setSelected(null);
    setSubmitted(false);
    if (currentQuestionIdx < activeQuestions.length - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
    } else {
      setQuizFinished(true);
    }
  };

  if (quizFinished) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-3xl shadow-md border border-slate-100 p-8">
          <div className="w-16 h-16 bg-violet-50 text-violet-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-violet-100">
            <Sparkles className="w-8 h-8 animate-pulse" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-800">Quiz Completed!</h2>
          <p className="text-slate-500 text-sm mt-1 mb-6">Excellent effort inside the verification module.</p>
          <div className="bg-slate-50 p-4 rounded-2xl mb-6 font-mono text-slate-700 text-sm">
            Final Evaluation Score: <span className="font-bold text-violet-600">{score} / {activeQuestions.length} Correct</span>
          </div>
          <button onClick={() => navigate('/dashboard')} className="w-full py-3.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 font-semibold text-white rounded-xl transition shadow-sm">
            Return to Dashboard Hub
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <button onClick={() => navigate('/dashboard')} className="inline-flex items-center space-x-2 text-slate-500 hover:text-slate-800 mb-8 font-medium transition">
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Dashboard</span>
      </button>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
        <div className="flex justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
          <span>Question {currentQuestionIdx + 1} of {activeQuestions.length}</span>
          <span>Session Score: {score}</span>
        </div>
        <h2 className="text-xl font-bold text-slate-800 mb-6">{currentQuestion.q}</h2>

        <div className="space-y-3 mb-6">
          {currentQuestion.c.map((choice, idx) => {
            let buttonStyle = 'border-slate-200 hover:border-slate-300 bg-white';
            if (selected === idx) buttonStyle = 'border-indigo-600 ring-2 ring-indigo-100 bg-indigo-50/20';
            if (submitted && idx === currentQuestion.a) buttonStyle = 'border-emerald-500 bg-emerald-50/50 text-emerald-900 font-semibold';
            if (submitted && selected === idx && selected !== currentQuestion.a) buttonStyle = 'border-rose-500 bg-rose-50/50 text-rose-900';

            return (
              <button key={idx} disabled={submitted} onClick={() => setSelected(idx)} className={`w-full text-left px-5 py-4 rounded-xl border font-medium text-slate-700 transition flex justify-between items-center ${buttonStyle}`}>
                <span>{choice}</span>
                {submitted && idx === currentQuestion.a && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                {submitted && selected === idx && selected !== currentQuestion.a && <AlertCircle className="w-5 h-5 text-rose-500" />}
              </button>
            );
          })}
        </div>

        {!submitted ? (
          <button onClick={handleAnswerSubmit} disabled={selected === null} className={`w-full py-4 rounded-xl font-semibold text-white transition ${selected !== null ? 'bg-slate-900 hover:bg-slate-800' : 'bg-slate-200 cursor-not-allowed'}`}>
            Verify Choice
          </button>
        ) : (
          <div className="mt-4">
            <p className="text-xs text-slate-500 italic mb-4">Context: {currentQuestion.r}</p>
            <button onClick={handleNextStep} className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 font-semibold text-white rounded-xl transition">
              {currentQuestionIdx < activeQuestions.length - 1 ? 'Next Question' : 'View Results'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}