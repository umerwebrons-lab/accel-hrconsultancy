import PageHero from '../components/PageHero'

export default function NotFound() {
  return (
    <PageHero
      crumbs={[{ label: 'Page not found' }]}
      eyebrow="Error 404"
      title="This page has"
      accent="moved on."
      lede="The link may be old or mistyped. These will get you back on track."
      actions={[{ label: 'Go to the homepage', href: '/' }, { label: 'Our services', href: '/services/' }, { label: 'Read our insights', href: '/blog/' }]}
    />
  )
}
