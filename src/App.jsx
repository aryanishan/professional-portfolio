import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Certifications from './pages/Certifications';
import CertificationDetail from './pages/CertificationDetail';
import Skills from './pages/Skills';
import SkillDetail from './pages/SkillDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import { Button } from './components/UI';
import Seo from './components/Seo';

function NotFound() {
  return (
    <>
      <Seo title="Not found" description="Page not found." />
      <section className="not-found">
        <h1>Page not found.</h1>
        <p>The page you requested does not exist.</p>
        <Button to="/">Back home</Button>
      </section>
    </>
  );
}

function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main className="shell">{children}</main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/certifications" element={<Certifications />} />
          <Route path="/certifications/:slug" element={<CertificationDetail />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/skills/:slug" element={<SkillDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
