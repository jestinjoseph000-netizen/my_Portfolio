// ─────────────────────────────────────────────────────────────
// All your content lives here. Edit text, links and images
// without touching any component. Everything below is sample
// text, replace it with your real details.
//
// Images: put files in /public/images and reference them like
//   image: '/images/syncora.png'
// Leave an image as null to show the dashed placeholder.
// Resume: put resume.pdf in /public and the button works.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Jestin P J',
  firstName: 'Jestin',
  title: 'Software Developer',
  tagline: 'Flutter/React/Python · Full-Stack · Exploring AI',
  email: 'jestinjoseph000@gmail.com',
  resume: '/Justin_PJ_CV.pdf', // e.g. '/resume.pdf'  (downloadable from the Resume button)
  linkedin: 'https://www.linkedin.com/in/jestin-p-j-9368492b7 ', // https://www.linkedin.com/in/your-profile
  github: 'https://github.com/jestinjoseph000-netizen', // https://github.com/your-username
  heroPhotoPosition: '50% 8%', // which part of the hero photo stays in frame (x% y%)
  heroPhoto: '/images/profile.jpg', // e.g. '/images/me.jpg'  (blob in the hero)
  aboutPhoto: '/images/profile1.jpg', // e.g. '/images/me-portrait.jpg'  (4:5 portrait in About)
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
    'My favourite part of a project is the moment the idea becomes something people can actually tap, click and use. I care about readable code, sensible data models and interfaces that feel calm and fast.',
    'Right now I’m looking for an internship where I can learn from a strong team, ship real features and keep growing across mobile, web and AI. Replace this paragraph with your own story.',
  ],
  facts: [
    { k: 'Location', v: 'Nilambur, India' },
    { k: 'Education', v: 'B.Voc Mobile Application Development' },
    { k: 'Languages', v: 'English, Hindi, Malayalam' },
    { k: 'Interests', v: 'Full Stack Development, APIs, AI' },
  ],
  stats: [
    { n: 3, label: 'Projects' },
    { n: 1, label: 'Internship' },
    { n: 3, label: 'Certificates' },
  ],
}

export const services = [
  { label: '01', title: 'Mobile apps', text: 'Cross-platform Flutter apps with clean architecture, smooth animation and offline-friendly data.', points: ['Flutter & Dart', 'State management', 'Supabase backend'] },
  { label: '02', title: 'Full-stack web', text: 'Responsive React front ends connected to Python and Django back ends with proper authentication.', points: ['React & Vite', 'Django REST', 'SQL databases'] },
  { label: '03', title: 'APIs & testing', text: 'Well-structured REST APIs that are documented, tested in Postman and easy for other developers to use.', points: ['REST design', 'Postman collections', 'Error handling'] },
  { label: '04', title: 'AI exploration', text: 'Learning how machine-learning features fit into real products, from simple models to smart assistants.', points: ['Python basics', 'Model APIs', 'Prototyping'] },
]

// logo = id of a symbol in src/components/LogoSprite.jsx
export const skills = [
  { label: '01 / mobile', title: 'Mobile Development', desc: 'Cross-platform and native apps for Android and iOS.', color: 'var(--accent)', from: [-90, 60, -14], items: [{ name: 'Xcode', logo: 'xcode' }, { name: 'Android Studio', logo: 'androidstudio' }, { name: 'VS Code', logo: 'vscode' }] },
  { label: '02 / frontend', title: 'Frontend', desc: 'Responsive, animated interfaces.', color: 'var(--c2)', from: [20, -80, 9], items: [{ name: 'React', logo: 'react' },{ name: 'Flutter', logo: 'flutter' },  { name: 'JavaScript', logo: 'js' }, { name: 'HTML', logo: 'html' }, { name: 'CSS', logo: 'css' }, { name: 'Bootstrap', logo: 'bootstrap' }] },
  { label: '03 / backend', title: 'Backend', desc: 'APIs, logic and server-side apps.', color: 'var(--c3)', from: [100, 50, 16], items: [{ name: 'Python', logo: 'py' }, { name: 'Django', logo: 'dj' }, { name: 'Node.js', logo: 'nodejs' }, { name: 'Express', logo: 'express' }, { name: 'Java', logo: 'java' }] },
  { label: '04 / data', title: 'Databases', desc: 'Relational and document databases.', color: 'var(--c4)', from: [-60, -60, 12], items: [{ name: 'SQL', logo: 'sql' }, { name: 'MySQL', logo: 'mysql' }, { name: 'MongoDB', logo: 'mongodb' }, { name: 'Supabase', logo: 'supa' }] },
  { label: '05 / apis', title: 'APIs & Testing', desc: 'Designing, calling and testing web services.', color: 'var(--c5)', from: [0, 90, -8], items: [{ name: 'REST API', logo: 'rest' }, { name: 'Postman', logo: 'postman' }, { name: 'JSON', logo: 'json' }] },
  { label: '06 / deploy', title: 'Deployment & Servers', desc: 'Building, hosting and shipping to the web.', color: 'var(--accent)', from: [80, -70, -15], items: [{ name: 'Netlify', logo: 'netlify' }, { name: 'Vercel', logo: 'vercel' }, { name: 'WAMP Server', logo: 'wamp' }, { name: 'Vite', logo: 'vite' }] },
  { label: '07 / tools', title: 'Git & Tools', desc: 'How I track, share and write code.', color: 'var(--c2)', from: [-80, 70, 13], items: [{ name: 'Git', logo: 'git' }, { name: 'GitHub', logo: 'gh' }] },
  { label: '08 / marketing', title: 'Marketing', desc: 'Reaching users once the product ships.', color: 'var(--c5)', from: [10, 80, -10], items: [{ name: 'Digital Marketing', logo: 'mkt' }, { name: 'SEO basics', logo: 'seo' }] },
  { label: '09 / exploring', title: 'Exploring', desc: 'Learning how intelligent features are built.', color: 'var(--c3)', from: [90, 60, 15], items: [{ name: 'AI', logo: 'ai' }, { name: 'Machine Learning', logo: 'ml' }] },
]

export const projects = [
  { label: 'Flagship', title: 'SYNCORA', text: 'Smart business management: inventory tracking, order management and business insights on one connected platform.', more: 'Tagline: “Smarter inventory. Better business.” SYNCORA lets a business manage products, monitor stock levels, process customer orders and explore useful insights from a single platform. The dashboard shows live totals for products, orders and revenue with a performance chart, and the core features are Inventory Tracking, Order Management and Business Insights. Built with Flutter, Dart, Supabase and PostgreSQL, with authentication and role-based access.', image: './images/syncora.jpg', placeholder: 'Project screenshot' },
  { label: 'Event Management System', title: 'EventPro', text: 'Events dashboard for bookings, calendar, invoices and finances, with live ticket and revenue stats.', more: 'EventPro is a dashboard for running events with confidence: create new events, track bookings and monitor revenue from one place. The sidebar covers Dashboard, Bookings, Calendar and Events, Finance (Invoices, Financials) and Communication (Inbox, Feedback, Gallery). The home view shows upcoming events, total bookings and tickets sold, a sales revenue chart for the last 7 months and a ticket-status breakdown (sold, pending, available).', image: './images/Eventpro.jpg', placeholder: 'Project screenshot' },
  { label: 'LMS', title: 'Library Management System', text: 'Library admin system for books, members and loans, with issue and return tracking.', more: 'A PHP-based library system running on a local WAMP server with MySQL. The sidebar gives access to Dashboard, Books, Members, Loans and Logout. The Book Loans page lets staff issue and return books and lists every loan with Loan ID, book title, member, issue date, due date, return date and a colour-coded status: On Loan, Returned, or Overdue (with the overdue date highlighted in red).', image: './images/Lms.jpg', placeholder: 'Project screenshot' },
  { label: 'SYNCORA feature', title: 'Barcode Product Scanner', text:  'Scan a product barcode and the add-product form fills itself in, using a barcode lookup API.', more: 'Scan a barcode with the camera and the app calls a barcode lookup API, then automatically fills the add-product form with the product image, barcode number, name, description and company. It saves manual typing and reduces entry mistakes when stocking new products. Includes handling for barcodes that are not found, so the form can still be filled in manually. The lookup API was tested in Postman before it was connected to the app. Built into SYNCORA with Flutter, Dart and Supabase.', image: './images/barcode.jpg', placeholder: 'Project screenshot' },
  { label: 'Portfolio', title: 'Portfolio Website', text: 'This site: React and Vite, a glowing neural-network background, a 3D project ring and a stacking certificate deck.', more: 'A recruiter-focused developer portfolio built with React and Vite. Highlights: an animated canvas neural network that reacts to the pointer, a live typing code window and orbiting tech logos in the hero, scroll-triggered transitions, tap-to-read project and certificate cards, a skills section with logos, and a contact form. Fully responsive and ready to deploy on Netlify or Vercel.', image: './images/portfolio.jpg', placeholder: 'Project screenshot' },
  { label: 'Next up', title: 'Your next project', text: 'A placeholder slide for whatever you build next.', more: 'Duplicate any slide to show more work. Describe the idea, the tools and the result.', image: null, placeholder: 'Project screenshot' },
]

export const journey = [
  { when: '1 month · June 2026', title: 'Python Intern, Luminar Technolab', text: 'Completed a one-month internship program in Python at Luminar Technolab’s Calicut branch (Software Training Institute), Kerala. Add the projects and tools you worked with.' },
  { when: 'Oct 2025', title: 'AI For All, AI Appreciate stage', text: 'Took part in the AI For All program run with Intel, CBSE and Digital India, and completed the AI Appreciate stage.' },
  { when: 'Jan 2024 · 3 months', title: 'Digital Marketing with MS Office', text: 'Completed the 3-month course at ILCC Computer Education, Edakkara centre, with grade A+.' },
  { when: 'Add years', title: 'B.Voc, Mobile Application Development', text: 'Add your college or university name, key subjects, final-year project and highlights.' },
  { when: 'Ongoing', title: 'Self-learning & projects', text: 'Courses, open-source work and side projects you keep building to sharpen Flutter, React, Python and API skills.' },
]

export const certs = [
  { title: 'Digital Marketing with MS Office', text: 'ILCC Computer Education · 3-month course · 30 Jan 2024 · Grade A+', more: 'Certificate of Attainment for successfully completing a 3-month course in Digital Marketing with MS Office at the Edakkara centre of ILCC Computer Education (a division of Ligate Technologies Pvt. Ltd., an ISO 9001:2008 certified company). Awarded on 30 January 2024 with grade A+. Registration No. KER/2023/2163.', image: './images/Lcc_certficate.jpg', placeholder: 'Certificate image' },
  { title: 'Python Internship, Luminar Technolab', text: 'One-month internship program in Python · Calicut, Kerala · 11 June 2026', more: 'Internship certificate awarded by the academic council of Luminar Technolab (Software Training Institute) for successfully completing a one-month internship program in Python at the Calicut, Kerala branch on 11 June 2026. Serial No. 10386 · Register No. LUM/CLT/50147.', image: './images/luminar_cert.jpg', placeholder: 'Certificate image' },
  { title: 'AI For All, AI Appreciate', text: 'Certificate of Participation · Intel × CBSE × Digital India · 03/10/2025', more: 'Certificate of Participation for taking part in the AI For All program and completing the AI Appreciate stage on 03/10/2025. The program is run with Intel, the Central Board of Secondary Education (CBSE) and Digital India, and the certificate is signed by Intel’s Director for Government Partnerships & Initiatives (Asia Pacific & Japan) and CBSE’s Director (Training & Skill Education).', image: './images/AI_APPRECIATE_CERTIFICATE.jpg', placeholder: 'Certificate image' },
]

export const contact = {
  heading: 'Let’s build something together.',
  text: 'I’m open to Flutter/React, full-stack and junior developer internships. Send me a message and I’ll reply quickly.',
  info: [
    { k: 'Email', v: 'jestinjoseph000@gmail.com' },
    { k: 'Location', v: 'Nilambur, India' },
    { k: 'Availability', v: 'Open to internships · reply within 24 hours' },
  ],
}
