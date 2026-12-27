import { BookCheck, Flame, Brain, Zap, Crown } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { quizzes } from '../data/learning';

export function useAchievements() {
  const { stats, state } = useApp();
  const best = Math.max(0, ...quizzes.map((q) => state.quizResults[q.id]?.best ?? 0));
  const make = (id, title, how, icon, gradient, value, goal) => ({ id, title, how, icon, gradient, value: Math.min(value, goal), goal, unlocked: value >= goal });
  return [
    make('first', 'First Course Completed', 'Finish any course', BookCheck, 'primary', stats.completed.length, 1),
    make('streak', '7-Day Learning Streak', 'Learn seven days in a row', Flame, 'pink', stats.streak, 7),
    make('quiz', 'Quiz Master', 'Score 80% or more on a quiz', Brain, 'cyan', best, 80),
    make('fast', 'Fast Learner', 'Complete 3 lessons in this demo', Zap, 'sunset', state.lessonsToday, 3),
    make('champ', 'Learning Champion', 'Complete 4 courses', Crown, 'indigo', stats.completed.length, 4),
  ];
}
