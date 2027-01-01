import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Route, Routes } from 'react-router-dom';
import Intro from './components/Intro';
import Projects from './components/Projects';
import Experience from './components/Experience';
import PinpointOverview from './components/PinpointOverview';
import Pinpoint from './components/Pinpoint';
import './App.css';

const AppContent = () => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <div className="App min-h-screen px-5 sm:px-8 bg-white text-zinc-950 dark:bg-zinc-950 dark:text-white">
      <Intro />
      <main className="mx-auto max-w-3xl">
        <Experience />
        <Projects />
        <section className="pb-10">
          <h2 className="mb-3 text-2xl font-semibold tracking-tight">Education</h2>
          <div className="border-t border-zinc-200 pt-5 dark:border-zinc-800">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="text-lg font-semibold tracking-tight">University of British Columbia</h3>
              <span className="text-sm text-zinc-600 dark:text-zinc-400">Expected May 2028</span>
            </div>
            <p className="text-sm font-medium">Bachelor of Science in Computer Science</p>
            <p className="mt-2 max-w-2xl text-[15px] leading-6 text-zinc-700 dark:text-zinc-300">
              Selected coursework includes algorithms and data structures, operating systems,
              computer networking, relational databases, and applied machine learning.
            </p>
          </div>
        </section>
      </main>
      <footer className="mx-auto flex max-w-3xl flex-wrap justify-between gap-3 border-t border-zinc-200 py-8 text-sm dark:border-zinc-800">
        <a className="contact" href="mailto:memm.milad@gmail.com">memm.milad@gmail.com</a>
        <button className="contact" onClick={() => setDarkMode(!darkMode)}>{darkMode ? "Light" : "Dark"} mode</button>
      </footer>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AppContent />} />
        <Route path="/projects/pinpoint" element={<PinpointOverview />} />
        <Route path="/pinpoint" element={<Pinpoint />} />
      </Routes>
    </Router>
  );
}

export default App;
