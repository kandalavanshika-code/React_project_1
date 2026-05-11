import React from 'react';
import Sidebar from '../components/Sidebar';
import PlaylistCard from '../components/PlaylistCard';
import './Library.css';

const playlists = [
  {
    id: 1,
    name: 'Night City Drives',
    info: 'Playlist • 24 Songs',
    cover: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 2,
    name: 'Lofi Study Beats',
    info: 'Playlist • 50 Songs',
    cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 3,
    name: 'Weekend Club Mix',
    info: 'Playlist • 18 Songs',
    cover: 'https://images.unsplash.com/photo-1581417478175-a9ef18f210c2?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 4,
    name: 'Deep Focus',
    info: 'Playlist • 30 Songs',
    cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 5,
    name: 'Liked Songs',
    info: 'Playlist • 128 Songs',
    cover: 'https://images.unsplash.com/photo-1458560871784-56d23406c091?w=500&auto=format&fit=crop&q=60'
  }
];

const Library = () => {
  return (
    <>
      <Sidebar />
      <main className="main">
        <header className="top-bar-library">
          <h2>Your Playlists & Albums</h2>
        </header>

        <h1>Your Library</h1>

        <section className="playlists">
          {playlists.map(playlist => (
            <PlaylistCard key={playlist.id} playlist={playlist} />
          ))}
        </section>
      </main>
    </>
  );
};

export default Library;