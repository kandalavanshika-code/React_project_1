import React, { useContext } from 'react';
import MusicContext from '../context/MusicContext';
import './SongCard.css';

const SongCard = ({ song }) => {
  const { playSongNow } = useContext(MusicContext);

  const handleClick = () => {
    playSongNow(song);
  };

  return (
    <div className="song-card" onClick={handleClick}>
      <img src={song.cover} alt={song.title} />
      <h3>{song.title}</h3>
      <p>{song.artist}</p>
    </div>
  );
};

export default SongCard;