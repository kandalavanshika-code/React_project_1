import React, { useState, useContext } from 'react';
import Sidebar from '../components/Sidebar';
import SearchBar from '../components/SearchBar';
import SongCard from '../components/SongCard';
import MusicContext from '../context/MusicContext';
import './Home.css';

const Home = () => {
  const { songs, searchSongs } = useContext(MusicContext);
  const [displayedSongs, setDisplayedSongs] = useState(songs);

  const handleSearch = (query) => {
    const results = searchSongs(query);
    setDisplayedSongs(results);
  };

  const handleReset = () => {
    setDisplayedSongs(songs);
  };

  return (
    <>
      <Sidebar />
      <main className="main">
        <header className="top-bar">
          <SearchBar onSearch={handleSearch} />
        </header>

        <h1>Trending Now</h1>

        {displayedSongs.length === 0 ? (
          <div className="no-results">
            <p>No songs found.</p>
            <button onClick={handleReset} className="reset-btn">
              Show All Songs
            </button>
          </div>
        ) : (
          <section className="songs">
            {displayedSongs.map(song => (
              <SongCard key={song.id} song={song} />
            ))}
          </section>
        )}
      </main>
    </>
  );
};

export default Home;