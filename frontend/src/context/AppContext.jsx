import React, { createContext, useState, useContext, useEffect } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [xp, setXp] = useState(() => Number(localStorage.getItem('user_xp')) || 0);
  const [streak, setStreak] = useState(5);
  const [completedLessons, setCompletedLessons] = useState(() => {
    return JSON.parse(localStorage.getItem('completed_lessons')) || [];
  });
  const [reminderTime, setReminderTime] = useState(() => localStorage.getItem('reminder_time') || '');

  useEffect(() => {
    localStorage.setItem('user_xp', xp);
  }, [xp]);

  useEffect(() => {
    localStorage.setItem('completed_lessons', JSON.stringify(completedLessons));
  }, [completedLessons]);

  const addXp = (amount) => setXp((prev) => prev + amount);
  
  const completeLesson = (lessonId) => {
    if (!completedLessons.includes(lessonId)) {
      setCompletedLessons([...completedLessons, lessonId]);
      addXp(50); // Reward 50 XP for finishing a lesson track
    }
  };

  const saveReminder = (time) => {
    setReminderTime(time);
    localStorage.setItem('reminder_time', time);
  };

  return (
    <AppContext.Provider value={{ xp, streak, completedLessons, reminderTime, addXp, completeLesson, saveReminder }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);