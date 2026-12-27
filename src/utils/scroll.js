export const scrollToSection = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

export const formatDate = (value) => new Date(value).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
export const dueDate = (offset) => formatDate(Date.now() + offset * 864e5);
