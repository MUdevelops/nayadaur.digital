import Splash from './Splash.jsx'
import ExpansionOffer from './ExpansionOffer.jsx'
import Sprite from './Sprite.jsx'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import ToTop from './ToTop.jsx'
import Particles from './Particles.jsx'
import WhatsAppFloat from './WhatsAppFloat.jsx'
import RobotLoader from './RobotLoader.jsx'
import useSiteEffects from '../hooks/useSiteEffects.js'

export default function Layout({ children }) {
  useSiteEffects()
  return (
    <>
      <Splash />
      <Sprite />
      <a className="skip-link" href="#main">Skip to main content</a>
      <Header />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer />
      <ToTop />
      <WhatsAppFloat />
      <RobotLoader />
      <ExpansionOffer />
      <Particles />
    </>
  )
}
