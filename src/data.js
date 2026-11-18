// Edit your information and featured projects here.
export const profile = {
  name: 'Carlo James T. Magsipoc',
  role: 'Full-Stack Developer',
  location: 'MANILA, PH',
  status: 'Available for Internship',
  bio: `Hi, I'm Carlo, a Computer Science student and Full-Stack Developer.
    I create web applications using React, JavaScript, Node.js, Express,
    and MySQL. I enjoy building useful features, designing straightforward
    user experiences, and turning ideas into working applications.`,
  email: 'jamesmagsipc887@gmail.com',
  github: 'https://github.com/jamesCarl1204',
  facebook: 'https://facebook.com/carloj.magsipoc.7/',
  tiktok: 'https://tiktok.com/@carl88120',
}

export const stack = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Express', 'Mysql']

// Replace the preview images in public/projects/ or update the paths below.
export const projects = [
  {
    category: 'School Project',
    title: 'Qr Code-based attendance monitoring system',
    description: 'A QR Code Attendance Monitoring System that automates student attendance tracking, sends real-time email notifications to parents, and provides an AI chatbot to assist teachers with attendance-related tasks.',
    url: 'https://rmc-attendance-system.vercel.app/',
    liveUrl: 'https://rmc-attendance-system.vercel.app/',
    repoUrl: 'https://github.com/jamesCarl1204/QrCode-based-attendance-system',
    laptopImage: '/projects/image1laptop.png',
    phoneImage: '/projects/image1phone.png',
    tech: ['react', 'node.js', 'express', 'mysql'],
  },
  {
    category: 'ONLINE TOOLS',
    title: 'ASSESS WATCH',
    description: 'AssessWatch is a web platform for monitoring browser activity during online assessments and work sessions. Participants join through a Chrome extension with a session code, and proctors see tab switches, focus loss, copy/paste activity, and AI-site visits live on a dashboard.',
    url: 'https://github.com/jamesCarl1204/Assess-Watch',
    repoUrl: 'https://github.com/jamesCarl1204/Assess-Watch',
    laptopImage: '/projects/image.png',
    phoneImage: '/projects/project-2-phone.png',
    tech: ['WebAssembly', 'Monaco Editor', 'Rust', 'Docker', 'Node.js'],
  },
  {
    category: 'Parish Information System',
    title: 'OLAP – Parish Information Management System',
    description: 'A parish information system for Our Lady of the Airways Parish. It is being designed to provide parish information, service details, certificate requests, and appointment inquiries for parishioners, alongside a staff portal for handling parish records and requests. Request tracking, record management, notifications, and reporting are part of the planned system features.',
    url: 'https://github.com/jamesCarl1204/OLAP',
    repoUrl: 'https://github.com/jamesCarl1204/OLAP',
    laptopImage: '/projects/project-3-laptop.png',
    phoneImage: '/projects/project-3-phone.png',
    tech: ['React', 'Vite', 'JavaScript', 'CSS Modules'],
  },
]
