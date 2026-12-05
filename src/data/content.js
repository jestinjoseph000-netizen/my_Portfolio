// ─────────────────────────────────────────────────────────────
// All your content lives here. Edit text, links and images
// without touching any component.
//
// Images: put files in /public/images and reference them like
//   image: '/images/syncora.png'
// Leave an image as null to show the dashed placeholder.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Jestin P. Joseph',
  firstName: 'Jestin',
  title: 'Software Developer',
  tagline: 'Flutter · Full-Stack · Exploring AI',
  email: 'jestinjoseph000@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jestin-p-j-9368492b7 ', // https://www.linkedin.com/in/your-profile
  github: '#', // https://github.com/your-username
  heroPhoto: '/images/profile.jpg', // e.g. '/images/me.jpg'  (blob in the hero)
  aboutPhoto: '/images/profile.jpg', // e.g. '/images/me-portrait.jpg'  (4:5 portrait in About)
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Work' },
  { id: 'journey', label: 'Journey' },
  { id: 'certs', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  paragraphs: [
    'I’m a B.Voc graduate who enjoys building apps from the database up to the interface. I’ve made inventory, event and library systems, and I love turning messy workflows into clean, reliable products.',
    'I’m looking for an internship where I can learn from a strong team and contribute from day one.',
  ],
  stats: [
    { n: 3, label: 'Projects' },
    { n: 1, label: 'Internship' },
    { n: 3, label: 'Certificates' },
  ],
}

// logo = id of a symbol in src/components/LogoSprite.jsx
export const skills = [
  { label: '01 / mobile', title: 'Mobile', desc: 'Cross-platform apps from a single codebase.', color: 'var(--accent)', from: [-90, 60, -14], items: [{ name: 'Flutter', logo: 'flutter' }, { name: 'Dart', logo: 'dart' }] },
  { label: '02 / frontend', title: 'Frontend', desc: 'Responsive, animated interfaces.', color: 'var(--c2)', from: [20, -80, 9], items: [{ name: 'React', logo: 'react' }, { name: 'JavaScript', logo: 'js' }, { name: 'HTML', logo: 'html' }, { name: 'CSS', logo: 'css' }] },
  { label: '03 / backend', title: 'Backend', desc: 'APIs, logic and server-side apps.', color: 'var(--c3)', from: [100, 50, 16], items: [{ name: 'Python', logo: 'py' }, { name: 'Django', logo: 'dj' }, { name: 'Java', logo: 'java' }] },
  { label: '04 / data', title: 'Database & Tools', desc: 'Schemas, queries and version control.', color: 'var(--c4)', from: [-60, -60, 12], items: [{ name: 'SQL', logo: 'sql' }, { name: 'Supabase', logo: 'supa' }, { name: 'Git', logo: 'git' }, { name: 'GitHub', logo: 'gh' }] },
  { label: '05 / marketing', title: 'Marketing', desc: 'Reaching users once the product ships.', color: 'var(--c5)', from: [0, 90, -8], items: [{ name: 'Digital Marketing', logo: 'mkt' }, { name: 'SEO basics', logo: 'seo' }] },
  { label: '06 / exploring', title: 'Exploring', desc: 'Learning how intelligent features are built.', color: 'var(--accent)', from: [80, -70, -15], items: [{ name: 'AI', logo: 'ai' }, { name: 'Machine Learning', logo: 'ml' }] },
]

export const projects = [
  { label: 'Flagship', title: 'SYNCORA', text: 'Smart inventory and order management built with Flutter and Supabase.', more: 'Products, stock movements, orders, customers, analytics and invoices, with role-based access. Replace this with the problem it solves, your contribution and the challenges you handled.', image: null, placeholder: 'Project screenshot' },
  { label: 'Project 02', title: 'Event Management System', text: 'Create events, handle registrations and manage them from an admin panel.', more: 'Add your stack, the features you implemented, how the database is structured and what you learned.', image: null, placeholder: 'Project screenshot' },
  { label: 'Project 03', title: 'Library Management System', text: 'Books, members and borrowing flows on a clean database design.', more: 'Add your stack, the CRUD operations you built and any reports or search features.', image: null, placeholder: 'Project screenshot' },
  { label: 'Next up', title: 'Your next project', text: 'A placeholder slide for whatever you build next.', more: 'Duplicate any slide to show more work. Describe the idea, the tools and the result.', image: null, placeholder: 'Project screenshot' },
]

export const journey = [
  { when: '1 month · add dates', title: 'Intern, Luminar Technolab', text: 'Describe what you built, the tools you used and what you learned.' },
  { when: 'add years', title: 'B.Voc, your degree name', text: 'College or university name, key subjects and highlights.' },
]

export const certs = [
  { title: 'Digital Marketing', text: 'Issuer, year and a short summary of the course.', more: 'Add what the course covered, tools you practised and any project you completed.', image: null, placeholder: 'Certificate image' },
  { title: 'Internship, Luminar Technolab', text: 'One-month internship certificate.', more: 'Mention your role, the technologies you worked with and what you delivered.', image: null, placeholder: 'Certificate image' },
  { title: 'AI Workshop', text: 'Workshop certificate on AI fundamentals.', more: 'Add the host, the date and the topics you explored.', image: null, placeholder: 'Certificate image' },
]

export const contact = {
  heading: 'Let’s build something together.',
  text: 'I’m open to Flutter, full-stack and junior developer internships. Send me a message.',
}
