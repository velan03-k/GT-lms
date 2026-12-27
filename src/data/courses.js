export const categories = ['Web Development', 'Java Programming', 'Python', 'UI/UX Design', 'Data Science', 'Cloud Computing', 'Cybersecurity', 'Mobile App Development'];

export const instructors = {
  maya: { name: 'Dr. Maya Raman', title: 'Principal Frontend Architect', bio: 'Builds design systems and teaches modern web engineering.', color: '#7C3AED' },
  arjun: { name: 'Arjun Mehta', title: 'Senior Java Engineer', bio: 'Twelve years of backend systems and mentoring.', color: '#2563EB' },
  elena: { name: 'Elena Torres', title: 'Data Scientist', bio: 'Turns messy data into decisions people can act on.', color: '#06B6D4' },
  noah: { name: 'Noah Williams', title: 'Cloud and Security Consultant', bio: 'Helps teams ship secure infrastructure.', color: '#6366F1' },
  priya: { name: 'Priya Nair', title: 'Lead Product Designer', bio: 'Designs research-led, accessible products.', color: '#EC4899' },
};

// id, title, category, instructor, hours, level, rating, students, price, skills, description, module titles
const raw = [
  ['react', 'Modern React: From Basics to Production', 0, 'maya', 18, 'Intermediate', 4.9, 12480, 0, ['React', 'Hooks', 'Routing', 'State'], 'Build fast, maintainable interfaces with components, hooks and routing.', ['React foundations', 'State and effects', 'Shipping to production']],
  ['fullstack', 'Full-Stack Web Bootcamp', 0, 'maya', 32, 'Beginner', 4.8, 20110, 79, ['HTML/CSS', 'Node.js', 'REST APIs', 'MongoDB'], 'Go from your first web page to a deployed full-stack application.', ['Web fundamentals', 'Server side', 'Databases and deployment']],
  ['java', 'Java Programming Masterclass', 1, 'arjun', 26, 'Beginner', 4.7, 15890, 59, ['OOP', 'Collections', 'Streams', 'Testing'], 'Learn object-oriented Java with practical, industry-style exercises.', ['Language essentials', 'Object-oriented design', 'Collections and streams']],
  ['python', 'Python for Everyone', 2, 'elena', 14, 'Beginner', 4.8, 24320, 0, ['Syntax', 'Automation', 'Files', 'APIs'], 'A friendly path into programming and everyday automation.', ['Getting started', 'Working with data', 'Automating tasks']],
  ['uiux', 'UI/UX Design Essentials', 3, 'priya', 12, 'Beginner', 4.9, 9870, 49, ['Research', 'Wireframing', 'Prototyping', 'Accessibility'], 'Design interfaces people understand and enjoy.', ['Understanding users', 'Visual design', 'Prototype and test']],
  ['datascience', 'Data Science with Real Datasets', 4, 'elena', 30, 'Intermediate', 4.7, 11240, 89, ['Pandas', 'Statistics', 'Visualisation', 'Modelling'], 'Explore, visualise and model data from start to finish.', ['Exploring data', 'Statistics that matter', 'First models']],
  ['cloud', 'Cloud Computing Fundamentals', 5, 'noah', 16, 'Beginner', 4.6, 8420, 39, ['Compute', 'Storage', 'Networking', 'IaC'], 'Understand the building blocks of modern cloud platforms.', ['Cloud concepts', 'Core services', 'Operating in the cloud']],
  ['security', 'Cybersecurity Foundations', 6, 'noah', 20, 'Intermediate', 4.8, 7630, 69, ['Threat modelling', 'Identity', 'Encryption', 'Response'], 'Protect systems and data with practical defensive habits.', ['Security mindset', 'Protecting identities and data', 'Detect and respond']],
  ['mobile', 'Mobile Apps with React Native', 7, 'maya', 22, 'Intermediate', 4.6, 6980, 59, ['React Native', 'Navigation', 'Storage', 'Publishing'], 'Ship one codebase to both major mobile platforms.', ['Mobile basics', 'Building screens', 'Release your app']],
  ['spring', 'Spring Boot Microservices', 1, 'arjun', 24, 'Advanced', 4.7, 5320, 99, ['Spring Boot', 'APIs', 'Messaging', 'Observability'], 'Design and operate resilient Java services.', ['Service foundations', 'Communication patterns', 'Running in production']],
  ['ml', 'Applied Machine Learning', 4, 'elena', 28, 'Advanced', 4.8, 6450, 109, ['Features', 'Evaluation', 'Tuning', 'Deployment'], 'Take models beyond the notebook and into products.', ['Framing problems', 'Training and evaluation', 'Deploying models']],
  ['figma', 'Design Systems in Practice', 3, 'priya', 10, 'Intermediate', 4.9, 4210, 0, ['Tokens', 'Components', 'Documentation', 'Governance'], 'Create a consistent, scalable visual language.', ['Foundations', 'Component library', 'Adoption']],
];

const lessonNames = ['Introduction and goals', 'Core concepts', 'Guided practice', 'Mini project'];

export const courses = raw.map(([id, title, cat, ins, hours, level, rating, students, price, skills, description, mods]) => ({
  id, title, category: categories[cat], instructor: ins, hours, level, rating, students, price, skills, description,
  modules: mods.map((m, mi) => ({
    title: m,
    lessons: lessonNames.slice(0, mi === 2 ? 4 : 3).map((n, li) => ({ id: `${id}-${mi}-${li}`, title: `${m}: ${n}`, minutes: 8 + ((mi * 3 + li * 5) % 14) })),
  })),
}));

export const getCourse = (id) => courses.find((c) => c.id === id);
export const lessonsOf = (course) => course.modules.flatMap((m) => m.lessons);

export const reviews = [
  { name: 'Sample learner A', stars: 5, text: 'Clear explanations and the projects made the ideas stick.' },
  { name: 'Sample learner B', stars: 5, text: 'Short lessons fit neatly around my working day.' },
  { name: 'Sample learner C', stars: 4, text: 'Great pacing. I would welcome a few more exercises.' },
];
