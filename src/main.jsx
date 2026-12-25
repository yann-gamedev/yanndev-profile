import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import ArticlesPage from './Articles';
import GamePage, { gamePage } from './Game';
import './style.css';
import './articles.css';
import './game.css';

// ponytail: full-page links cover four routes; add a router when client-side navigation is needed.
const pathname = window.location.pathname;
const isGame = pathname.replace(/\/*$/, '/') === gamePage.path;
const page = pathname === '/' ? <App /> : isGame ? <GamePage /> : <ArticlesPage pathname={pathname} />;

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {page}
  </React.StrictMode>,
);
