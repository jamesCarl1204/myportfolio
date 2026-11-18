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
    title: 'QR Code-Based Attendance System',
    description: 'A school attendance platform with separate Admin, Teacher, and Student portals. Key features include QR code scanning for student entry and exit, attendance monitoring and records, parent email notifications, announcements, and an AI-powered Class Attendance Assistant chatbot.',
    url: 'https://rmc-attendance-system.vercel.app/',
    liveUrl: 'https://rmc-attendance-system.vercel.app/',
    repoUrl: 'https://github.com/jamesCarl1204/QrCode-based-attendance-system',
    laptopImage: '/projects/image1laptop.png',
    phoneImage: '/projects/image1phone.png',
    tech: ['React', 'Node.js', 'Express', 'MySQL'],
  },
  {
    category: 'Online Assessment Project',
    title: 'AssessWatch',
    description: 'An online assessment and remote interview monitoring system designed for teachers. It provides a teacher dashboard, student roster, and activity timeline to review events such as tab changes, loss of window focus, and paste activity. Monitoring signals are presented for instructor review, not as automatic proof of misconduct.',
    url: 'https://github.com/jamesCarl1204/Assess-Watch',
    repoUrl: 'https://github.com/jamesCarl1204/Assess-Watch',
    laptopImage: '/projects/image.png',
    phoneImage: '/projects/project-2-phone.png',
    tech: ['React', 'Vite', 'Node.js', 'Express', 'MySQL'],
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
