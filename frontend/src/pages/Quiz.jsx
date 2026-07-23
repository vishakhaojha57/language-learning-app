import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { getLessons, getQuiz, submitQuiz } from '../services/api';
import { ArrowLeft, Sparkles, Loader2, Target } from 'lucide-react';

export default function Quiz() {
  const navigate = useNavigate();
  const { addXp } = useApp();
  const currentLangId = localStorage.getItem('userLanguage') || 'es';
  
  const [lessonId, setLessonId] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [answers, setAnswers] = useState([]); // Array of { questionId, selectedOption }
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [quizResult, setQuizResult] = useState(null); // Will hold the result from backend

  useEffect(() => {
    const fetchQuizData = async () => {
      try {
        const langMap = { es: 'Spanish', fr: 'French', de: 'German', ja: 'Japanese' };
        const languageName = langMap[currentLangId] || 'French';
        
        // 1. Fetch Lesson ID
        const lessonRes = await getLessons(languageName);
        if (!lessonRes.data || !lessonRes.data.data || lessonRes.data.data.length === 0) {
          setError(`No module found for ${languageName}.`);
          setLoading(false);
          return;
        }
        
        const targetLessonId = lessonRes.data.data[0]._id;
        setLessonId(targetLessonId);

        // 2. Fetch Quiz Questions for that lesson
        const quizRes = await getQuiz(targetLessonId);
        if (!quizRes.data || !quizRes.data.data || quizRes.data.data.length === 0) {
          setError(`No quiz questions found for ${languageName}.`);
        } else {
          setQuestions(quizRes.data.data);
        }
      } catch (err) {
        console.error("Error fetching quiz data:", err);
        setError("Failed to load evaluation checkpoints.");
      } finally {
        setLoading(false);
      }
    };
    
    fetchQuizData();
  }, [currentLangId]);

  const handleNextStep = () => {
    if (selectedOption === null) return;
    
    const currentQ = questions[currentQuestionIdx];
    
    // Save the answer for current question
    const newAnswers = [...answers, { 
      questionId: currentQ._id, 
      selectedOption: currentQ.options[selectedOption] 
    }];
    setAnswers(newAnswers);
    
    if (currentQuestionIdx < questions.length - 1) {
      // Go to next question
      setSelectedOption(null);
      setCurrentQuestionIdx(currentQuestionIdx + 1);
    } else {
      // Submit to backend
      submitAllAnswers(newAnswers);
    }
  };

  const submitAllAnswers = async (finalAnswers) => {
    setIsSubmitting(true);
    try {
      const res = await submitQuiz(lessonId, finalAnswers);
      if (res.data && res.data.success) {
        setQuizResult(res.data.data);
        // Reward some XP in context based on score
        if (res.data.data.score > 0) {
          addXp(res.data.data.score); // Award XP directly mapped to percentage score
        }
      }
    } catch (err) {
      console.error("Error submitting quiz:", err);
      setError("Failed to submit answers to the server.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
      </div>
    );
  }

  if (error || questions.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 text-center">
        <button onClick={() => navigate('/dashboard')} className="inline-flex items-center space-x-2 text-slate-500 hover:text-slate-800 mb-8 font-medium transition">
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Dashboard</span>
        </button>
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-12">
          <Target className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-slate-800 mb-2">Checkpoints Unavailable</h2>
          <p className="text-slate-500">{error || "Checkpoints are not yet configured for this language."}</p>
        </div>
      </div>
    );
  }

  if (quizResult) {
    const passed = quizResult.isCompleted;
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-3xl shadow-md border border-slate-100 p-8">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 border ${passed ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-rose-50 text-rose-600 border-rose-100'}`}>
            <Sparkles className="w-8 h-8 animate-pulse" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-800 mb-2">
            {passed ? 'Evaluation Passed!' : 'Evaluation Failed'}
          </h2>
          <p className="text-slate-500 text-sm mt-1 mb-6">
            {passed ? 'Excellent effort inside the verification module.' : 'Keep practicing and try again!'}
          </p>
          <div className="bg-slate-50 p-5 rounded-2xl mb-6 font-mono text-slate-700 text-sm border border-slate-200">
            <div className="flex justify-between mb-2">
              <span>Correct Answers:</span>
              <span className="font-bold">{quizResult.correctAnswersCount} / {quizResult.totalQuestions}</span>
            </div>
            <div className="flex justify-between">
              <span>Final Score:</span>
              <span className={`font-bold ${passed ? 'text-emerald-600' : 'text-rose-600'}`}>{quizResult.score}%</span>
            </div>
          </div>
          <button onClick={() => navigate('/dashboard')} className="w-full py-3.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 font-semibold text-white rounded-xl transition shadow-sm">
            Return to Dashboard Hub
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIdx];

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <button onClick={() => navigate('/dashboard')} className="inline-flex items-center space-x-2 text-slate-500 hover:text-slate-800 mb-8 font-medium transition">
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Dashboard</span>
      </button>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 lg:p-10">
        <div className="flex justify-between items-center text-xs font-bold text-slate-400 uppercase tracking-wider mb-6">
          <span>Question {currentQuestionIdx + 1} of {questions.length}</span>
          <span className="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full">{currentQuestion.points} Points</span>
        </div>
        
        <h2 className="text-2xl font-bold text-slate-800 mb-8 leading-snug">{currentQuestion.question}</h2>

        <div className="space-y-4 mb-10">
          {currentQuestion.options.map((choice, idx) => {
            const isSelected = selectedOption === idx;
            return (
              <button 
                key={idx} 
                disabled={isSubmitting} 
                onClick={() => setSelectedOption(idx)} 
                className={`w-full text-left px-6 py-5 rounded-xl border-2 font-medium transition-all ${
                  isSelected 
                    ? 'border-indigo-600 bg-indigo-50/50 text-indigo-900 shadow-sm' 
                    : 'border-slate-100 hover:border-slate-300 text-slate-700 bg-white hover:bg-slate-50'
                }`}
              >
                {choice}
              </button>
            );
          })}
        </div>

        <button 
          onClick={handleNextStep} 
          disabled={selectedOption === null || isSubmitting} 
          className={`w-full py-4 rounded-xl font-bold text-white transition flex items-center justify-center space-x-2 ${
            selectedOption !== null 
              ? 'bg-slate-900 hover:bg-slate-800 shadow-md' 
              : 'bg-slate-200 cursor-not-allowed'
          }`}
        >
          {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : null}
          <span>{currentQuestionIdx < questions.length - 1 ? 'Save & Next Question' : 'Submit Evaluation'}</span>
        </button>
      </div>
    </div>
  );
}