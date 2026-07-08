import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Key, Mail, User, ArrowRight } from 'lucide-react';

export default function Auth() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Later, you'll attach your teammate's Axios login endpoint here
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-violet-50 px-4">
      <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-100 border border-slate-100 max-w-md w-full">
        <div className="flex flex-col items-center text-center mb-8">
          <div className="bg-gradient-to-tr from-violet-600 to-indigo-600 p-3 rounded-2xl text-white shadow-md shadow-indigo-100 mb-3">
            <BookOpen className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            {isLogin ? 'Continue your global language journey' : 'Start learning a brand new language today'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-500 tracking-wider mb-1.5">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-3.5 text-slate-400 w-5 h-5" />
                <input type="text" placeholder="John Doe" required className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition" />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-500 tracking-wider mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-3.5 text-slate-400 w-5 h-5" />
              <input type="email" placeholder="you@example.com" required className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-500 tracking-wider mb-1.5">Password</label>
            <div className="relative">
              <Key className="absolute left-4 top-3.5 text-slate-400 w-5 h-5" />
              <input type="password" placeholder="••••••••" required className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition" />
            </div>
          </div>

          <button type="submit" className="w-full py-3.5 mt-2 inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-semibold rounded-xl transition duration-200 shadow-md shadow-indigo-100 group">
            <span>{isLogin ? 'Sign In' : 'Get Started'}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-slate-100 text-center text-sm">
          <button onClick={() => setIsLogin(!isLogin)} className="text-violet-600 font-medium hover:text-violet-700 transition">
            {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Log in'}
          </button>
        </div>
      </div>
    </div>
  );
}