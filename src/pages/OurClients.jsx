import { clients } from '../data/content'
import PageHero from '../components/PageHero'
import Eyebrow from '../components/Eyebrow'
import Testimonials from '../components/Testimonials'
import Contact from '../components/Contact'
import { PhotoSplit } from '../components/Photos'
import { SHOW_PAGE_PHOTOS } from '../config'

export default function OurClients() {
  const intro = (
    <>
          <header className="block-head">
            <Eyebrow>Our valuable clients</Eyebrow>
            <h2 className="h-sec">We’re proud to work with amazing clients</h2>
          </header>
          <div className="prose">
            <p>As our work experience spans over a decade, we have successfully helped organizations across various industries in fulfilling their HR needs. From medical and hospitality to marketing, media and technology, we have all the resources to reach out to the most talented candidates across different sectors. We help hire executives, managers, freshers and much more. Our services extend beyond recruitment and we also help in orientation, training, visa, and immigration.</p>
            <p>If you are looking to streamline your HR department, get in touch with Accel HR Consulting and we will make the entire process a smooth experience for you.</p>
          </div>
    </>
  )
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Clients' }]}
        eyebrow="Our clients"
        title="We know the secret"
        accent="of your success."
        lede="Accel HR Consulting is your full-service HR partner. We don't just help you fill vacant positions, we provide end-to-end HR solutions that have the potential to take your company to new heights."
        photo="clients"
      />
      <section className="sec sec--white">
        {SHOW_PAGE_PHOTOS
          ? <div className="wrap"><PhotoSplit names={['clients', 'headhunting-3']}>{intro}</PhotoSplit></div>
          : <div className="wrap split">{intro}</div>}
        <ul className="wrap logo-wall">
          {clients.map((c, i) => (
            <li className="logo-chip" key={i}><img src={c.src} alt={c.name === 'Client' ? 'Accel client logo' : c.name} loading="lazy" /></li>
          ))}
        </ul>
      </section>
      <Testimonials />
      <Contact />
    </>
  )
}
