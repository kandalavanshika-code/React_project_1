import React, { createContext, useState, useRef, useEffect } from 'react';

const MusicContext = createContext();

const initialSongs = [
  {
    id: 1,
    title: 'Synthwave Drifter',
    artist: 'Lazerpunk',
    cover: 'https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?w=500&auto=format&fit=crop&q=60',
    audioSrc: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
  },
  {
    id: 2,
    title: 'Chill Lofi Beats',
    artist: 'Quiet Mornings',
    cover: 'https://plus.unsplash.com/premium_photo-1759379166523-8dc97148dcb8?w=500&auto=format&fit=crop&q=60',
    audioSrc: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'
  },
  {
    id: 3,
    title: 'Neon Tokyo',
    artist: 'Midnight City',
    cover: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=500&auto=format&fit=crop&q=60',
    audioSrc: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'
  },
  {
    id: 4,
    title: 'Ocean Drive',
    artist: 'Miami Nights',
    cover: 'https://images.unsplash.com/photo-1484291470158-b8f8d608850d?w=500&auto=format&fit=crop&q=60',
    audioSrc: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3'
  },
  {
    id: 5,
    title: 'Star Gazer',
    artist: 'Cosmic Array',
    cover: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=500&auto=format&fit=crop&q=60',
    audioSrc: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3'
  },
  {
    id: 6,
    title: 'Forest Rain',
    artist: 'Nature Sounds',
    cover: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=500&auto=format&fit=crop&q=60',
    audioSrc: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3'
  },
  {
    id: 7,
    title: 'Desert Mirage',
    artist: 'Oasis',
    cover: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=500&auto=format&fit=crop&q=60',
    audioSrc: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3'
  },
  {
    id: 8,
    title: 'Deep House',
    artist: 'Club Mix',
    cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&auto=format&fit=crop&q=60',
    audioSrc: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3'
  }
];

export const MusicProvider = ({ children }) => {
  const audioRef = useRef(new Audio());
  const [songs] = useState(initialSongs);
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;

    const updateTime = () => {
      setCurrentTime(audio.currentTime);
    };

    const updateDuration = () => {
      setDuration(audio.duration);
    };

    const handleEnded = () => {
      playNext();
    };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  const loadSong = (song) => {
    const audio = audioRef.current;
    audio.src = song.audioSrc;
    setCurrentSong(song);
    const index = songs.findIndex(s => s.id === song.id);
    setCurrentSongIndex(index);
  };

  const playSong = () => {
    audioRef.current.play();
    setIsPlaying(true);
  };

  const pauseSong = () => {
    audioRef.current.pause();
    setIsPlaying(false);
  };

  const togglePlayPause = () => {
    if (isPlaying) {
      pauseSong();
    } else {
      if (!currentSong) {
        loadSong(songs[0]);
      }
      playSong();
    }
  };

  const playSongNow = (song) => {
    loadSong(song);
    playSong();
  };

  const playNext = () => {
    let nextIndex = currentSongIndex + 1;
    if (nextIndex >= songs.length) {
      nextIndex = 0;
    }
    loadSong(songs[nextIndex]);
    playSong();
  };

  const playPrevious = () => {
    let prevIndex = currentSongIndex - 1;
    if (prevIndex < 0) {
      prevIndex = songs.length - 1;
    }
    loadSong(songs[prevIndex]);
    playSong();
  };

  const seek = (time) => {
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  };

  const searchSongs = (query) => {
    if (!query.trim()) {
      return songs;
    }
    return songs.filter(song =>
      song.title.toLowerCase().includes(query.toLowerCase()) ||
      song.artist.toLowerCase().includes(query.toLowerCase())
    );
  };

  return (
    <MusicContext.Provider
      value={{
        songs,
        currentSong,
        isPlaying,
        currentTime,
        duration,
        playSongNow,
        togglePlayPause,
        playNext,
        playPrevious,
        seek,
        searchSongs,
        loadSong,
        playSong,
        pauseSong
      }}
    >
      {children}
    </MusicContext.Provider>
  );
};

export default MusicContext;