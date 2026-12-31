// Hand-picked internal links between service pages, location pages and articles.
export const READING = {
  '/services/career-support/': ['resume-checklist-dubai', 'dubai-job-interview-preparation', 'get-a-job-in-dubai'],
  '/services/employee-handbook/': ['uae-hr-policies', 'leave-types-uae', 'working-hours-uae'],
  '/services/employee-reference-check/': ['experience-letter-uae', 'probation-period-uae', 'uae-employee-onboarding-checklist'],
  '/services/employer-of-record/': ['uae-visa-sponsorship', 'wage-protection-system-wps-works-in-uae', 'calculate-gratuity-uae'],
  '/services/headhunting/': ['lateral-hiring', 'why-companies-trust-recruitment-agencies', 'choosing-a-recruitment-agency-uae'],
  '/services/hrms-consulting/': ['hr-software', 'employee-self-service-ess', 'wage-protection-system-wps-works-in-uae'],
  '/services/international-recruitment/': ['uae-work-visa', 'uae-visa-sponsorship', 'uae-labour-card'],
  '/services/manpower/': ['blue-collar-vs-white-collar', 'overtime-calculation-in-uae', 'salary-deductions-uae'],
  '/services/orientation-program/': ['uae-employee-onboarding-checklist', 'probation-period-uae', 'employee-self-service-ess'],
  '/services/organization-restructuring/': ['employee-termination-uae', 'uae-notice-period', 'calculate-gratuity-uae'],
  '/services/policies-procedures/': ['uae-hr-policies', 'maternity-and-paternity-leave', 'public-holidays-uae'],
  '/services/psychometric-assessments/': ['what-is-the-recruitment-process-and-how-do-recruiting-companies-work', 'dubai-interview-questions-and-answers', 'lateral-hiring'],
  '/services/recruitment/': ['what-is-the-recruitment-process-and-how-do-recruiting-companies-work', 'choosing-a-recruitment-agency-uae', 'dubai-uae-demanding-jobs'],
  '/services/outsourcing/': ['wage-protection-system-wps-works-in-uae', 'uae-hr-policies', 'salary-deductions-uae'],
  '/recruitment-agency-dubai/': ['recruitment-agencies-in-dubai', 'recruitment-agencies-in-uae', 'recruitment-agencies-in-sharjah'],
  '/recruitment-agency-abu-dhabi/': ['recruitment-agencies-in-abu-dhabi', 'uae-labour-card', 'uae-notice-period'],
  '/recruitment-agency-riyadh/': ['recruitment-agencies-in-riyadh', 'buraydah-recruitment-agencies', 'al-kharj-recruitment-agencies'],
  '/recruitment-agency-dammam/': ['recruitment-agencies-in-dammam', 'recruitment-agencies-in-khobar', 'jubail-recruitment-agencies'],
  '/recruitment-agency-india/': ['mumbai-recruitment-agencies', 'pune-recruitment-agencies', 'bangalore-recruitment-agencies'],
}

export const reading = (path, index) => (READING[path] || []).map((slug) => index.find((p) => p.slug === slug)).filter(Boolean)

// Links from an article back to the pages that sell the matching service.
const page = {
  dubai: ['/recruitment-agency-dubai/', 'Recruitment agency in Dubai'],
  abudhabi: ['/recruitment-agency-abu-dhabi/', 'Recruitment agency in Abu Dhabi'],
  riyadh: ['/recruitment-agency-riyadh/', 'Recruitment agency in Riyadh'],
  dammam: ['/recruitment-agency-dammam/', 'Recruitment agency in Dammam'],
  india: ['/recruitment-agency-india/', 'Recruitment agency in India'],
  recruitment: ['/services/recruitment/', 'Recruitment services'],
  headhunting: ['/services/headhunting/', 'Headhunting services'],
  manpower: ['/services/manpower/', 'Manpower services'],
  outsourcing: ['/services/outsourcing/', 'HR outsourcing'],
  policies: ['/services/policies-procedures/', 'HR policies and procedures'],
  career: ['/services/career-support/', 'Career support services'],
  openings: ['/current-openings/', 'Current job openings'],
}

export function serviceLinks(slug, topic) {
  const keys = []
  if (/mumbai|pune|bangalore/.test(slug)) keys.push('india')
  else if (/dammam|khobar|jubail|hofuf|mubarraz|hafr/.test(slug)) keys.push('dammam')
  else if (/riyadh|kharj|buraydah|khamis|abha|jazan|mecca|medina|najran|tabuk|taif|yanbu|jeddah/.test(slug)) keys.push('riyadh')
  else if (/abu-dhabi/.test(slug)) keys.push('abudhabi')
  else if (topic !== 'UAE HR & Law') keys.push('dubai')
  if (topic === 'Careers') keys.push('openings', 'career')
  else if (topic === 'Recruitment') keys.push('recruitment', 'headhunting', 'manpower')
  else keys.push('outsourcing', 'policies', 'dubai')
  return keys.slice(0, 4).map((k) => page[k])
}
