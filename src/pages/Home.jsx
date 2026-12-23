import Hero from '../components/Hero'
import Clients from '../components/Clients'
import Expertise from '../components/Expertise'
import About from '../components/About'
import Stats from '../components/Stats'
import Services from '../components/Services'
import Process from '../components/Process'
import WhyUs from '../components/WhyUs'
import Global from '../components/Global'
import Testimonials from '../components/Testimonials'
import Team from '../components/Team'
import Contact from '../components/Contact'
import Band from '../components/Band'
import Lifecycle from '../components/Lifecycle'

export default function Home({ ready }) {
  return (
    <>
      <Hero ready={ready} />
      <Clients />
      <Expertise />
      <Band words={['People', 'Potential', 'Accelerated', 'Recruitment', 'HR Consulting', 'Headhunting']} />
      <About more />
      <Stats />
      <Services />
      <Process />
      <WhyUs />
      <Lifecycle />
      <Band dark reverse words={['Headhunting', 'Manpower', 'Psychometrics', 'HRMS', 'Onboarding', 'Restructuring']} />
      <Global />
      <Testimonials />
      <Team />
      <Contact />
    </>
  )
}
