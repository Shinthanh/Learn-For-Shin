import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import MathGame from './subjects/Math/MathGame';
import MathMenu from './subjects/Math/MathMenu';
import MathLevelSelect from './subjects/Math/MathLevelSelect';
import MathDifficultySelect from './subjects/Math/MathDifficultySelect';
import StickerGallery from './components/StickerGallery';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/math" element={<MathMenu />} />
        <Route path="/math/:type" element={<MathLevelSelect />} />
        <Route path="/math/:type/:level" element={<MathDifficultySelect />} />
        <Route path="/math/:type/:level/:difficulty" element={<MathGame />} />
        <Route path="/stickers" element={<StickerGallery />} />
      </Routes>
    </Router>
  );
}

export default App;
