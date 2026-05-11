import React, { useContext } from 'react';
import MusicContext from '../context/MusicContext';
import './MusicPlayer.css';

const MusicPlayer = () => {
  const {
    currentSong,
    isPlaying,
    currentTime,
    duration,
    togglePlayPause,
    playNext,
    playPrevious,
    seek
  } = useContext(MusicContext);

  const formatTime = (time) => {
    if (!time || isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleProgressChange = (e) => {
    seek(parseFloat(e.target.value));
  };

  const progressPercent = duration ? (currentTime / duration) * 100 : 0;

  return (
    <footer className="player">
      <div className="now-playing">
        {currentSong && (
          <>
            <img src={currentSong.cover} alt="Album Cover" />
            <div className="track-info">
              <span>{currentSong.title}</span>
              <small>{currentSong.artist}</small>
            </div>
          </>
        )}
        {!currentSong && (
          <div className="track-info">
            <span>Select a song</span>
            <small>to start playing</small>
          </div>
        )}
      </div>

      <div className="controls-container">
        <div className="controls">
          <button
            id="prev-btn"
            onClick={playPrevious}
            aria-label="Previous"
            title="Previous"
          >
            ⏮
          </button>
          <button
            id="play-btn"
            onClick={togglePlayPause}
            aria-label="Play/Pause"
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? '⏸' : '▶'}
          </button>
          <button
            id="next-btn"
            onClick={playNext}
            aria-label="Next"
            title="Next"
          >
            ⏭
          </button>
        </div>
        <div className="progress-container">
          <span id="current-time">{formatTime(currentTime)}</span>
          <input
            type="range"
            id="progress-bar"
            min="0"
            max={duration || 100}
            value={currentTime}
            onChange={handleProgressChange}
            aria-label="Progress"
          />
          <span id="duration-time">{formatTime(duration)}</span>
        </div>
      </div>
    </footer>
  );
};

export default MusicPlayer;