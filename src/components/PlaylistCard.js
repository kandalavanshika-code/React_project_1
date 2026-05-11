import React from 'react';
import './PlaylistCard.css';

const PlaylistCard = ({ playlist }) => {
  return (
    <div className="playlist-card">
      <img src={playlist.cover} alt={playlist.name} />
      <h3>{playlist.name}</h3>
      <p>{playlist.info}</p>
    </div>
  );
};

export default PlaylistCard;