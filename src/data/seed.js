export const users = [
  { id: 'admin-1', name: 'Dr. Ananya Rao', email: 'ananya@joineazy.demo', role: 'admin', initials: 'AR' },
  { id: 'admin-2', name: 'Prof. Rahul Mehta', email: 'rahul@joineazy.demo', role: 'admin', initials: 'RM' },
  { id: 'student-1', name: 'Aarav Sharma', email: 'aarav@joineazy.demo', role: 'student', initials: 'AS' },
  { id: 'student-2', name: 'Isha Patel', email: 'isha@joineazy.demo', role: 'student', initials: 'IP' },
  { id: 'student-3', name: 'Kabir Singh', email: 'kabir@joineazy.demo', role: 'student', initials: 'KS' },
  { id: 'student-4', name: 'Meera Joshi', email: 'meera@joineazy.demo', role: 'student', initials: 'MJ' },
  { id: 'student-5', name: 'Vivaan Desai', email: 'vivaan@joineazy.demo', role: 'student', initials: 'VD' },
];
export const initialAssignments = [
  { id: 'a-101', creatorId: 'admin-1', title: 'UX Research Case Study', description: 'Conduct a usability review of a digital product. Include research goals, three key findings and actionable recommendations.', dueDate: '2026-12-22', driveLink: 'https://drive.google.com/drive/my-drive', assignees: ['student-1','student-2','student-3','student-4','student-5'], submittedBy: ['student-1','student-3','student-4'], createdAt: '2026-12-10' },
  { id: 'a-102', creatorId: 'admin-1', title: 'React Component Challenge', description: 'Build a reusable, accessible component and explain its state management and responsive behaviour.', dueDate: '2026-12-27', driveLink: 'https://drive.google.com/drive/my-drive', assignees: ['student-1','student-2','student-3','student-4','student-5'], submittedBy: ['student-2'], createdAt: '2026-12-11' },
  { id: 'a-103', creatorId: 'admin-1', title: 'Product Thinking Reflection', description: 'Write a short reflection on a product you use daily and identify one opportunity to improve its experience.', dueDate: '2026-12-15', driveLink: 'https://drive.google.com/drive/my-drive', assignees: ['student-1','student-2','student-3','student-4','student-5'], submittedBy: ['student-1','student-2','student-3','student-4','student-5'], createdAt: '2026-12-05' },
  { id: 'a-201', creatorId: 'admin-2', title: 'Frontend Performance Audit', description: 'Audit a website for performance and accessibility. Submit a concise report with measurable improvements.', dueDate: '2026-12-29', driveLink: 'https://drive.google.com/drive/my-drive', assignees: ['student-1','student-2','student-3'], submittedBy: ['student-1'], createdAt: '2026-12-12' },
];