import { getCourse, lessonsOf } from './courses';
import { initialThreads, initialNotifications } from './learning';

export const DEMO = { email: 'demo@learnsphere.com', password: 'LearnSphere123' };

const daysAgo = (n) => new Date(Date.now() - n * 864e5).toISOString();

const enrol = (id, fraction, when) => {
  const ids = lessonsOf(getCourse(id)).map((l) => l.id);
  const done = ids.slice(0, Math.round(ids.length * fraction));
  return { done, enrolledAt: daysAgo(when), completedAt: fraction === 1 ? daysAgo(Math.floor(when / 3)) : null };
};

export function makeSeed() {
  return {
    theme: 'light',
    welcomeSeen: false,
    profile: { name: 'Alex Johnson', email: DEMO.email, bio: 'Curious learner building skills in web development and design.', avatar: '' },
    prefs: { emailAlerts: true, courseReminders: true, weeklyDigest: false, autoplay: false, compact: false },
    enrolled: {
      react: enrol('react', 0.6, 20), java: enrol('java', 0.3, 30), datascience: enrol('datascience', 0.2, 12),
      uiux: enrol('uiux', 1, 90), python: enrol('python', 1, 120),
    },
    submissions: {
      a4: { file: 'booking-wireframes.pdf', date: daysAgo(14), grade: 92, feedback: 'Excellent flow and clear annotations. Consider an error state on the payment step.' },
      a5: { file: 'organiser.py', date: daysAgo(22), grade: 36, feedback: 'Clean and readable. Add handling for duplicate file names.' },
    },
    quizResults: {},
    notifications: initialNotifications,
    threads: initialThreads,
    notes: {},
    discussions: {},
    enquiries: [],
    lessonsToday: 0,
    activity: [
      { id: 1, text: 'Completed a lesson in Modern React', at: daysAgo(0) },
      { id: 2, text: 'Received 92/100 for Wireframe a booking flow', at: daysAgo(2) },
      { id: 3, text: 'Earned the UI/UX Design certificate', at: daysAgo(5) },
    ],
  };
}
