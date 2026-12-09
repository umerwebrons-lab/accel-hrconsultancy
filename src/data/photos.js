import { url } from '../lib/url'

// One photo per page topic. Files: public/media/photo/<name>.webp and <name>-sm.webp.
export const ALT = {
  'career-support': 'Career consultant coaching a job seeker',
  'employee-handbook': 'HR advisors reviewing an employee handbook',
  'employee-reference-check': 'Recruiter checking a candidate’s references',
  headhunting: 'Executive reviewing leadership candidate profiles',
  'hrms-consulting': 'HR team working on an HR management system',
  'international-recruitment': 'International professional arriving at an airport',
  manpower: 'Engineers reviewing plans on a construction site',
  'orientation-program': 'Orientation session for new employees',
  'organization-restructuring': 'Team planning a new organisation structure',
  'policies-procedures': 'Signing an HR policy document',
  'psychometric-assessments': 'Candidate completing an assessment',
  recruitment: 'Job candidate in an interview with a hiring panel',
  outsourcing: 'HR specialists working together with a client',
  resume: 'Recruiter holding a candidate’s CV',
  about: 'Accel-style consulting team in a working session',
  services: 'HR consultants advising a client',
  clients: 'Handshake with a new client',
  contact: 'Consultant welcoming a client to a meeting',
  openings: 'Job interview in a high-rise office',
  apply: 'Candidate meeting recruiters',
  'post-job': 'Employer briefing a recruiter on a role',
  blog: 'CV, cover letter and coffee on a desk',
  dubai: 'Dubai skyline with Burj Khalifa at sunset',
  'abu-dhabi': 'Abu Dhabi skyline and Etihad Towers',
  riyadh: 'Riyadh skyline with Kingdom Centre at dusk',
  dammam: 'Al Khobar water tower in Saudi Arabia’s Eastern Province',
  india: 'Mumbai skyline at night',
}
ALT.about = 'Consulting team in a working session'

export const photo = (name, small) => url(`/media/photo/${name}${small ? '-sm' : ''}.webp`)
