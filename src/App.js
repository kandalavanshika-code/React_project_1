import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MusicProvider } from './context/MusicContext';
import Home from './pages/Home';
import Library from './pages/Library';
import MusicPlayer from './components/MusicPlayer';
import './App.css';

function App() {
  return (
    <MusicProvider>
      <BrowserRouter>
        <div className="app-container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/library" element={<Library />} />
          </Routes>
          <MusicPlayer />
        </div>
      </BrowserRouter>
    </MusicProvider>
  );
}

export default App;