import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { useDocumentTitle } from './hooks/useDocumentTitle';
import { LanguageProvider } from './i18n';
import { NotFound } from './pages/NotFound';
import { About } from './sections/About';
import { AgentDemo } from './sections/AgentDemo';
import { Contact } from './sections/Contact';
import { Experience } from './sections/Experience';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';

const ProjectDetails = lazy(() => import('./pages/ProjectDetails'));

function Layout() {
  const { pathname, hash, key } = useLocation();

  // React Router keeps the scroll position between pages. Go to the section
  // in the hash when there is one, and to the top when the page changes.
  useEffect(() => {
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, key]);

  return (
    <>
      <Navbar />
      <Suspense fallback={<main id="main" className="min-h-screen" />}>
        <Outlet />
      </Suspense>
      <Footer />
      <Analytics />
    </>
  );
}

function Home() {
  useDocumentTitle('Fabrizzio Sana | Software Engineer');

  return (
    <main id="main">
      <Hero />
      <AgentDemo />
      <Experience />
      <Projects />
      <About />
      <Contact />
    </main>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/project/:id" element={<ProjectDetails />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
