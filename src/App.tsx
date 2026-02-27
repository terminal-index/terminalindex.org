import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Home from './pages/Home';
import Vfio from './pages/Vfio';
import Pdx206 from './pages/Pdx206';
import Wayland from './pages/Wayland';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/vfio" element={<Vfio />} />
        <Route path="/pdx206" element={<Pdx206 />} />
        <Route path="/wayland" element={<Wayland />} />
      </Routes>
    </Router>
  );
}

export default App;
