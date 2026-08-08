import { useState, lazy, Suspense } from 'react';
import { motion } from 'motion/react';
import Navigation from './components/Navigation';
import Hero from './sections/Hero';
import ToastNotification from './components/ToastNotification';
import './App.css';

// Lazy load heavy sections — only Hero loads immediately
const About = lazy(() => import('./sections/About'));
const TechStack = lazy(() => import('./sections/TechStack'));
const Projects = lazy(() => import('./sections/Projects'));
const Education = lazy(() => import('./sections/Education'));
const Contact = lazy(() => import('./sections/Contact'));
const CaseStudyModal = lazy(() => import('./components/CaseStudyModal'));
const CvModal = lazy(() => import('./components/CvModal'));
const CertificateModal = lazy(() => import('./components/CertificateModal'));



function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCert, setSelectedCert] = useState(null);
  const [isCvOpen, setIsCvOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  const showToast = (msg) => {
    setToastMessage(msg);
    setToastVisible(true);
    setTimeout(() => {
      setToastVisible(false);
    }, 3500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="app-container"
    >
      <Navigation onOpenCv={() => setIsCvOpen(true)} />
      
      <main>
        <Hero onOpenCv={() => setIsCvOpen(true)} />
        <Suspense fallback={null}>
          <TechStack />
          <About />
          <Projects onSelectProject={(project) => setSelectedProject(project)} />
          <Education />
          <Contact onToast={showToast} />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        {selectedProject && (
          <CaseStudyModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}

        {isCvOpen && (
          <CvModal 
            onClose={() => setIsCvOpen(false)} 
            onToast={showToast}
          />
        )}

        {selectedCert && (
          <CertificateModal 
            cert={selectedCert} 
            onClose={() => setSelectedCert(null)} 
          />
        )}
      </Suspense>

      <ToastNotification 
        message={toastMessage} 
        isVisible={toastVisible} 
        onClose={() => setToastVisible(false)} 
      />
    </motion.div>
  );
}

export default App;
