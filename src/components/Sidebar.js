import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
  const location = useLocation();

  return (
    <aside className="sidebar">
      <h2>MusicBeats</h2>
      <nav>
        <ul>
          <li className={location.pathname === '/' ? 'active' : ''}>
            <Link to="/">Home</Link>
          </li>
          <li className={location.pathname === '/library' ? 'active' : ''}>
            <Link to="/library">Your Library</Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;