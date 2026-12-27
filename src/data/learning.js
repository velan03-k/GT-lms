export const assignments = [
  { id: 'a1', title: 'Build a reusable card component', courseId: 'react', due: 3, marks: 100, instructions: 'Create a card component that accepts a title, image and actions. Include a short note explaining your props.' },
  { id: 'a2', title: 'Model a library system', courseId: 'java', due: 6, marks: 50, instructions: 'Design classes for books, members and loans. Submit source files or a class diagram.' },
  { id: 'a3', title: 'Clean a messy sales dataset', courseId: 'datascience', due: 9, marks: 80, instructions: 'Handle missing values and duplicates, then summarise your findings in five bullet points.' },
  { id: 'a4', title: 'Wireframe a booking flow', courseId: 'uiux', due: -12, marks: 100, instructions: 'Sketch a three-screen booking flow and annotate your decisions.' },
  { id: 'a5', title: 'Automate a file organiser', courseId: 'python', due: -20, marks: 40, instructions: 'Write a script that sorts files into folders by type.' },
];

const q = (text, options, answer) => ({ text, options, answer });

export const quizzes = [
  { id: 'q-react', title: 'React Essentials', courseId: 'react', minutes: 6, level: 'Intermediate', questions: [
    q('Which hook stores local component state?', ['useEffect', 'useState', 'useMemo', 'useRef'], 1),
    q('What does a key help React do in a list?', ['Style items', 'Identify items between renders', 'Sort items', 'Fetch data'], 1),
    q('Props are best described as…', ['Read-only inputs to a component', 'Global variables', 'CSS rules', 'Server routes'], 0),
    q('When does an effect with an empty dependency array run?', ['Every render', 'Never', 'After the first mount', 'Before rendering'], 2),
    q('Which is valid JSX for a class name?', ['class="a"', 'className="a"', 'cssClass="a"', 'styleName="a"'], 1),
    q('What shares data deeply without prop drilling?', ['Context', 'Fragments', 'Portals', 'Keys'], 0),
  ] },
  { id: 'q-java', title: 'Java Fundamentals', courseId: 'java', minutes: 5, level: 'Beginner', questions: [
    q('Which keyword creates a subclass?', ['implements', 'extends', 'inherits', 'super'], 1),
    q('Which collection disallows duplicates?', ['ArrayList', 'LinkedList', 'HashSet', 'Array'], 2),
    q('Where does execution start?', ['main method', 'constructor', 'static block only', 'package line'], 0),
    q('A final variable…', ['can be reassigned once more', 'cannot be reassigned', 'is always static', 'is private'], 1),
    q('Which is not a primitive type?', ['int', 'double', 'boolean', 'String'], 3),
  ] },
  { id: 'q-python', title: 'Python Basics', courseId: 'python', minutes: 4, level: 'Beginner', questions: [
    q('Which creates a list?', ['{1, 2}', '(1, 2)', '[1, 2]', '<1, 2>'], 2),
    q('What does len("abc") return?', ['2', '3', '4', 'An error'], 1),
    q('How is a function defined?', ['func', 'def', 'function', 'lambda only'], 1),
    q('What is 7 // 2?', ['3.5', '4', '3', '1'], 2),
    q('Which type is immutable?', ['list', 'dict', 'set', 'tuple'], 3),
  ] },
  { id: 'q-uiux', title: 'Design Principles', courseId: 'uiux', minutes: 4, level: 'Beginner', questions: [
    q('A wireframe mainly shows…', ['Final colours', 'Structure and layout', 'Production code', 'Brand story'], 1),
    q('Good contrast mainly improves…', ['Readability', 'Load time', 'SEO only', 'File size'], 0),
    q('Usability testing should involve…', ['Only the designer', 'Representative users', 'No tasks', 'Only developers'], 1),
    q('Consistent spacing creates…', ['Visual rhythm', 'Latency', 'Bugs', 'Noise'], 0),
    q('A persona is…', ['A real customer record', 'A research-based user archetype', 'A colour set', 'A sitemap'], 1),
  ] },
];

export const paths = [
  { id: 'web', title: 'Frontend Engineer', gradient: 'primary', blurb: 'From design fundamentals to production React apps.', courses: ['figma', 'fullstack', 'react', 'mobile'] },
  { id: 'data', title: 'Data and AI Specialist', gradient: 'cyan', blurb: 'Python first, then analysis and machine learning.', courses: ['python', 'datascience', 'ml'] },
  { id: 'cloud', title: 'Cloud and Security Engineer', gradient: 'pink', blurb: 'Build, run and protect cloud systems.', courses: ['cloud', 'security', 'spring'] },
];

export const initialThreads = [
  { id: 't1', who: 'maya', unread: 1, messages: [
    { me: true, text: 'Hi Dr. Maya, should the capstone use React Router?', time: 'Yesterday' },
    { me: false, text: 'Yes. Two or three routes is plenty. Focus on clean components.', time: 'Yesterday' },
    { me: false, text: 'I also added a new resource to Module 2.', time: '09:14' },
  ] },
  { id: 't2', who: 'arjun', unread: 1, messages: [{ me: false, text: 'Nice progress on Java. Try the streams exercise next.', time: 'Mon' }] },
  { id: 't3', who: 'priya', unread: 0, messages: [{ me: true, text: 'Thank you for the wireframe feedback!', time: 'Fri' }, { me: false, text: 'You are welcome. Your annotations were very clear.', time: 'Fri' }] },
];

export const autoReplies = [
  'Thanks for your message. That is a good question, so start with the lesson resources and tell me where you get stuck.',
  'Great work so far. Keep the momentum going!',
  'I will cover that in the next session. (Simulated demo reply)',
];

export const initialNotifications = [
  { id: 'n1', title: 'Assignment due soon', body: 'Build a reusable card component is due in 3 days.', to: '/app/assignments', read: false },
  { id: 'n2', title: 'New message', body: 'Dr. Maya Raman sent you a message.', to: '/app/messages', read: false },
  { id: 'n3', title: 'Certificate ready', body: 'Your UI/UX Design certificate is available.', to: '/app/certificates', read: false },
  { id: 'n4', title: 'Streak milestone', body: 'You reached a 7-day learning streak.', to: '/app/achievements', read: true },
];

export const weekly = [
  { day: 'Mon', hours: 1.5 }, { day: 'Tue', hours: 2.2 }, { day: 'Wed', hours: 0.8 }, { day: 'Thu', hours: 2.6 },
  { day: 'Fri', hours: 1.9 }, { day: 'Sat', hours: 3.1 }, { day: 'Sun', hours: 1.2 },
];
export const monthly = [
  { month: 'Jul', progress: 12 }, { month: 'Aug', progress: 21 }, { month: 'Sep', progress: 30 },
  { month: 'Oct', progress: 39 }, { month: 'Nov', progress: 48 }, { month: 'Dec', progress: 57 },
];
