// Edit your information and featured projects here.
export const profile = {
  name: 'Carlo James T. Magsipoc',
  role: 'Aspiring Full-Stack Developer',
  location: 'MANILA, PH',
  status: 'Available for Internship',
  bio: `Hi, I'm Carlo, a Computer Science student and aspiring full-stack developer.
    I build practical web applications with React, JavaScript, Node.js, Express,
    and MySQL. I enjoy creating clean user interfaces, connecting applications
    to backend services, and turning real-world needs into useful digital solutions.`,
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
    description: 'A web-based attendance management system that uses session-based QR codes to record student attendance. It provides dedicated portals for administrators, teachers, and students, with attendance records and parent email notifications.',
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
    description: 'An online assessment and remote interview monitoring project that organizes browser activity signals—such as tab changes, loss of focus, and paste events—for instructor review. The signals provide context for review and are not treated as automatic proof of misconduct. The complete monitoring workflow is still in development.',
    url: 'https://github.com/jamesCarl1204/Assess-Watch',
    repoUrl: 'https://github.com/jamesCarl1204/Assess-Watch',
    laptopImage: '/projects/image.png',
    phoneImage: '/projects/project-2-phone.png',
    tech: ['React', 'Vite', 'Node.js', 'Express', 'MySQL'],
  },
  {
    category: 'Parish Information System',
    title: 'OLAP – Parish Information Management System',
    description: 'A parish information management system for Our Lady of the Airways Parish. The current project focuses on the frontend experience, including public information pages, service details, staff login, and certificate request interfaces. Backend APIs, database integration, and authentication are planned for the next development phase.',
    url: 'https://github.com/jamesCarl1204/OLAP',
    repoUrl: 'https://github.com/jamesCarl1204/OLAP',
    laptopImage: '/projects/project-3-laptop.png',
    phoneImage: '/projects/project-3-phone.png',
    tech: ['React', 'Vite', 'JavaScript', 'CSS Modules'],
  },
]
