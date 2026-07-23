import React, { createContext, useState, useContext, useEffect } from 'react';
import { getProgress, updateProgress as apiUpdateProgress } from '../services/api';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(5);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [reminderTime, setReminderTime] = useState(() => localStorage.getItem('reminder_time') || '');

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;

        const res = await getProgress();
        if (res.data.success) {
          const records = res.data.data;
          let loadedXp = 0;
          let loadedCompleted = [];
          records.forEach(r => {
            if (r.isCompleted) loadedXp += 50;
            if (r.score > 0) loadedXp += r.score;
            loadedCompleted.push(r.lesson?._id || r.lesson);
          });
          setXp(loadedXp);
          setCompletedLessons(loadedCompleted);
        }
      } catch (err) {
        console.error("Failed to load progress from backend", err);
      }
    };
    fetchProgress();
  }, []);

  const addXp = (amount) => setXp((prev) => prev + amount);
  
  const completeLesson = async (lessonId) => {
    if (!completedLessons.includes(lessonId)) {
      setCompletedLessons((prev) => [...prev, lessonId]);
      addXp(50);
      try {
        await apiUpdateProgress(lessonId, undefined, true);
      } catch (err) {
        console.error("Failed to save lesson completion to backend", err);
      }
    }
  };

  const syncQuizScore = async (lessonId, score) => {
    try {
      await apiUpdateProgress(lessonId, score);
    } catch (err) {
      console.error("Failed to sync quiz score", err);
    }
  };

  const saveReminder = (time) => {
    setReminderTime(time);
    localStorage.setItem('reminder_time', time);
  };

  return (
    <AppContext.Provider value={{ xp, streak, completedLessons, reminderTime, addXp, completeLesson, syncQuizScore, saveReminder }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);