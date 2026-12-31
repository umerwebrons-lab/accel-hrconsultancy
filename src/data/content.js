// All copy is carried over from the current accel-hrconsulting.com homepage,
// lightly edited for the new layout.

export const asset = (p) => `${import.meta.env.BASE_URL}media/${p}`

export const contact = {
  email: 'hello@accelhrc.com',
  phoneUAE: '+971 4 396 9600',
  phoneUAEHref: 'tel:+97143969600',
  phoneIN: '+91 20 2998 5016',
  phoneINHref: 'tel:+912029985016',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/accel-hr-consulting' },
    { label: 'Instagram', href: 'https://www.instagram.com/accel.hrc/' },
    { label: 'Facebook', href: 'https://www.facebook.com/people/Accel-Human-Resource-Consultants/100063714153858/' },
    { label: 'X', href: 'https://x.com/accelhrc' },
  ],
}

export const nav = [
  { label: 'About', href: '/about/' },
  { label: 'Services', href: '/services/', menu: 'services' },
  { label: 'Locations', href: '/recruitment-agency-dubai/', menu: 'locations' },
  { label: 'Careers', href: '/current-openings/', menu: 'careers' },
  { label: 'Clients', href: '/our-clients/' },
  { label: 'Insights', href: '/blog/' },
]

export const locations = [
  { title: 'Dubai', note: 'UAE office', href: '/recruitment-agency-dubai/' },
  { title: 'Abu Dhabi', note: 'United Arab Emirates', href: '/recruitment-agency-abu-dhabi/' },
  { title: 'Riyadh', note: 'Saudi Arabia', href: '/recruitment-agency-riyadh/' },
  { title: 'Dammam', note: 'Saudi Arabia', href: '/recruitment-agency-dammam/' },
  { title: 'India', note: 'Pune head quarters', href: '/recruitment-agency-india/' },
]

export const careers = [
  { title: 'Current openings', note: 'Browse roles', href: '/current-openings/' },
  { title: 'Apply for jobs', note: 'Send us your CV', href: '/apply-for-jobs/' },
  { title: 'Post a job', note: 'For employers', href: '/post-a-job/' },
]

export const clients = [
  'Sony', 'LG', 'Pepsi', 'MG Motor', 'Honda', 'Nestlé', 'Otis', 'Kohler', 'Sharaf DG', 'VFS Global',
  'Volvo', 'Julphar', 'Lagardère Travel Retail', 'Client', 'Toshiba', 'Dun & Bradstreet', 'Client',
  'Shory', 'DAMAC', 'Khidmah', 'flydubai', 'GAC', 'Amlak', 'IHC', 'Al Ghurair Group', 'Sinyar',
  'Client', 'Canadian Specialist Hospital', 'Imtiaz', 'Al Shamsi', 'Client',
].map((name, i) => ({ name, src: asset(`clients/client-${i + 1}.png`) }))

export const expertise = [
  {
    no: '01',
    href: '/services/recruitment/',
    kicker: 'Find your people',
    title: 'Recruitment Services',
    text: 'Sourcing top-tier talent across sectors for permanent and project-based roles, from specialist hires to senior leadership.',
    icon: 'UserSearch',
    points: ['Headhunting', 'Manpower', 'International hiring'],
  },
  {
    no: '02',
    href: '/services/hrms-consulting/',
    kicker: 'Build your foundation',
    title: 'Accel HR',
    text: 'Expert support in employee policies, compliance and HR strategy: the people-first systems that turn a growing workforce into a thriving business.',
    icon: 'Building2',
    points: ['Policies & procedures', 'Employee handbook', 'HRMS consulting'],
  },
]

export const countries = [
  'UAE', 'KSA', 'Qatar', 'Kuwait', 'Oman', 'Bahrain', 'USA', 'Spain', 'Mauritius',
  'Egypt', 'Turkey', 'India', 'Singapore', 'Malaysia', 'Jordan', 'Thailand', 'Azerbaijan', 'Georgia', 'Armenia',
]

export const pillars = [
  { key: 'Vision', text: 'To become the most trusted recruitment and HR partner across the Middle East and beyond.' },
  { key: 'Mission', text: 'To connect people and organizations with integrity, innovation, and excellence.' },
  { key: 'Values', text: 'Client-first mindset, transparent communication, continuous improvement.' },
]

export const stats = [
  { value: 3000, suffix: '+', label: 'Successful placements' },
  { value: 15, suffix: '+', label: 'Years of experience' },
  { value: 400, suffix: '+', label: 'Happy clients' },
  { value: 98, suffix: '%', label: 'Success rate' },
]

export const services = [
  { icon: 'Briefcase', title: 'Recruitment Services', href: '/services/recruitment/', text: 'End-to-end hiring solutions for diverse industries.', tag: 'Recruitment' },
  { icon: 'Cpu', title: 'HRMS Consulting Services', href: '/services/hrms-consulting/', text: 'Expert solutions for optimizing Human Resource Management Systems.', tag: 'HR Technology' },
  { icon: 'FileSignature', title: 'Employer of Record (EOR)', href: '/services/employer-of-record/', text: 'Hire in the UAE, KSA and India without a local entity. We act as the legal employer while you manage the work.', tag: 'Global Employment' },
  { icon: 'BookOpen', title: 'Employee Handbook', href: '/services/employee-handbook/', text: 'Comprehensive manuals outlining workplace policies and employee expectations.', tag: 'HR Consulting' },
  { icon: 'ShieldCheck', title: 'Employees Reference Check', href: '/services/employee-reference-check/', text: "Thorough verification of candidates' professional backgrounds and references.", tag: 'Screening' },
  { icon: 'Crosshair', title: 'Headhunting Services', href: '/services/headhunting/', text: 'Targeted recruitment of top-tier talent for specialized roles.', tag: 'Executive Search' },
  { icon: 'Globe', title: 'International Recruitments', href: '/services/international-recruitment/', text: 'Seamless hiring solutions for global talent acquisition.', tag: 'Global Talent' },
  { icon: 'Users', title: 'Manpower Services', href: '/services/manpower/', text: 'Efficient staffing solutions tailored to organizational needs.', tag: 'Staffing' },
  { icon: 'Sparkles', title: 'Orientation Program', href: '/services/orientation-program/', text: 'Structured onboarding to integrate new employees effectively.', tag: 'Onboarding' },
  { icon: 'Network', title: 'Organization Restructuring', href: '/services/organization-restructuring/', text: 'Strategic realignment of business structures for improved efficiency.', tag: 'Strategy' },
  { icon: 'FileCheck', title: 'Policies & Procedures', href: '/services/policies-procedures/', text: 'Customized frameworks to ensure compliance and operational clarity.', tag: 'Compliance' },
  { icon: 'Brain', title: 'Psychometric Assessments', href: '/services/psychometric-assessments/', text: "In-depth evaluations to match candidates' skills and personalities.", tag: 'Assessment' },
  { icon: 'Compass', title: 'Career Support Services', href: '/services/career-support/', text: 'Personalized guidance to enhance career growth and job search success.', tag: 'Candidates' },
]

export const process = [
  { no: '01', title: 'Understand & Analyze', text: 'We assess your hiring goals, timelines, and culture fit.' },
  { no: '02', title: 'Source & Screen', text: 'Using smart tools and headhunting to find ideal candidates.' },
  { no: '03', title: 'Interview & Assess', text: 'We conduct interviews and tests to ensure fit and skill.' },
  { no: '04', title: 'Place & Follow-Up', text: 'We help onboard the candidate and stay in touch for smooth transitions.' },
]

export const reasons = [
  { title: 'Faster turnaround time', note: 'Quick, focused shortlists' },
  { title: 'Highest quality staff', note: 'Rigorously screened' },
  { title: 'Premium client services', note: 'Personal, responsive service' },
  { title: 'Transparent pricing', note: 'No hidden costs' },
  { title: 'Legal employment', note: 'Fully compliant' },
  { title: 'Custom solutions', note: 'Built around you' },
]

export const offices = [
  {
    flag: asset('brand/flag-ae.webp'),
    city: 'Dubai',
    title: 'UAE Office',
    address: '108, First Floor, Al Nasr Plaza, Oud Metha, Dubai, UAE',
    phone: '+971 4 396 9600',
    phoneHref: 'tel:+97143969600',
  },
  {
    flag: asset('brand/flag-in.png'),
    city: 'Pune · Head Quarters',
    title: 'India Office',
    address: 'Office No: 1505, A1 Tower, Boulevard Towers, Sadhu Vaswani Chowk, Camp, Pune, India',
    phone: '+91 20 2998 5016',
    phoneHref: 'tel:+912029985016',
  },
]

export const testimonials = [
  {
    quote: 'Accel HR Consulting has been a success in meeting our expectations in all areas. Mr. Yash was very fast in providing the services and was always available for assistance. We would like to thank Accel HR Consulting for helping us find the right candidates. We would recommend Accel HR Consulting and their services.',
    name: 'Mr. Wasim Mankad',
    role: 'Finance Manager',
    org: 'Lagardère Travel Retail Middle East',
  },
  {
    quote: 'We are working with Accel HR Consultants for years, sourcing candidates around the globe with diversified skill sets. Ms. Anisha & team has a high level of integrity as a Recruiter and always going the extra mile to deliver the results, putting forward only those candidates who closely match our requirements. Having a partnership with Accel has significantly improved our time-to-hire on several key roles over the time. …',
    name: 'Mr. Victo Augustine',
    role: 'HR Manager',
    org: 'Independent Tobacco, Dubai',
  },
  {
    quote: 'They do an excellent job, are always punctual, and offer the most competitive rates. They have been very reasonably priced, and always do exactly what we ask of them. I’m happy to recommend the services of Accel HR Consulting.',
    name: 'Mr. Bruno Cruz',
    role: 'Group HR Manager',
    org: 'Intercat Hospitality, Dubai',
  },
  {
    quote: 'They are good at understanding the requirements and all details in that process. Professionalism and clear communication enable a smooth, ongoing partnership. Their ability to grasp and adapt to quickly changing requirements make them stand out.',
    name: 'Ms. Shruti Varshney',
    role: 'HR Manager',
    org: 'Dun & Bradstreet',
  },
  {
    quote: 'We are always pleased with the quality of Accel service and ongoing support from their side. The team is reliable, flexible, and always willing to go the extra mile to meet our recruitment needs. We are happy with our collaboration and look forward to continuing our partnership.',
    name: 'HR Director',
    org: 'Steelena',
  },
  {
    quote: 'I had the pleasure of working with Sashi as my HR consultant, and I can’t recommend her highly enough. From our first interaction, she demonstrated exceptional professionalism and a genuine kindness that made the entire process comfortable and enjoyable. … I highly recommend Accel and Priya for anyone seeking a reliable and supportive recruitment experience.',
    name: 'Ms. Samra',
    role: 'Candidate',
    org: 'Placed by Accel',
  },
]

const t = (slug, name, role) => ({ name, role, img: asset(`team/${slug}.jpg`) })

export const leadership = [
  t('yash-sainani', 'Yash Sainani', 'Founder | CEO'),
  t('kiran', 'Kiran', 'Managing Director (MD)'),
  t('muskaan-jethmalani', 'Muskaan Jethmalani', 'Managing Partner'),
]

export const team = [
  t('evita', 'Evita', 'Recruitment & Operations Manager'),
  t('ankur', 'Ankur', 'Business Manager'),
  t('rupesh-udamle', 'Rupesh Udamle', 'Principal Consultant'),
  t('amandeep-kaur', 'Amandeep Kaur', 'Head of Consulting'),
  t('kamal-bassi', 'Kamal Bassi', 'Corporate Legal Manager'),
  t('isha-pandey', 'Isha Pandey', 'Client Success Manager'),
  t('sana', 'Sana', 'Sr. Executive Recruiter'),
  t('priya-verma', 'Priya Verma', 'Sr. Recruitment Consultant'),
  t('bhavna-ajwani', 'Bhavna Ajwani', 'Sr. Consultant'),
  t('surya-dileep', 'Surya Dileep', 'Sr. Talent Acquisition Consultant'),
  t('aayushi-grover', 'Aayushi Grover', 'Sr. Recruitment Specialist'),
  t('priyanka-roy', 'Priyanka Roy', 'Sr. Recruitment Consultant'),
  t('simran', 'Simran', 'Recruitment Consultant'),
  t('madhuri-vanga', 'Madhuri Vanga', 'Recruitment Consultant'),
  t('nikita-gupta', 'Nikita Gupta', 'Senior Executive Recruiter'),
]
