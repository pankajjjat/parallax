import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import { StickyCta } from './components/Ui.jsx'
import Home from './pages/Home.jsx'
import {
  ServicesPage,
  ServiceDetailPage,
  WorkPage,
  WorkDetailPage,
  AboutPage,
  InsightsPage,
  PostPage,
  CareersPage,
  ContactPage,
  PrivacyPage,
  TermsPage,
  NotFoundPage,
} from './pages/Other.jsx'

const pages = {
  home: Home,
  services: ServicesPage,
  service: ServiceDetailPage,
  work: WorkPage,
  'work-item': WorkDetailPage,
  about: AboutPage,
  insights: InsightsPage,
  post: PostPage,
  careers: CareersPage,
  contact: ContactPage,
  privacy: PrivacyPage,
  terms: TermsPage,
}

export default function App({ page = 'home', slug = '' }) {
  const Page = pages[page] ?? NotFoundPage

  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Page slug={slug} />
      </main>
      <Footer />
      <StickyCta />
    </>
  )
}
