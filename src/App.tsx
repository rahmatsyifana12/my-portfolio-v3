import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import WorkExperience from './pages/WorkExperience';
import Projects from './pages/Projects';
import HonorsAwards from './pages/HonorsAwards';

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work-experience" element={<WorkExperience />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/honors-awards" element={<HonorsAwards />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
