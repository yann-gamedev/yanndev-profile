import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import ArticlesPage from './Articles';
import GamePage, { gamePages } from './Game';
import './style.css';
import './articles.css';
import './game.css';

// ponytail: full-page links cover five routes; add a router when client-side navigation is needed.
const pathname = window.location.pathname;
const gamePath = gamePages.find(({ path }) => path === pathname.replace(/\/*$/, '/'))?.path;
const page = pathname === '/' ? <App /> : gamePath ? <GamePage pathname={gamePath} /> : <ArticlesPage pathname={pathname} />;

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {page}
  </React.StrictMode>,
);
