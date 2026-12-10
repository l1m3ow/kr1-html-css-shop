import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './app.jsx';

const page = location.pathname.split('/').pop() || 'index.html';
createRoot(document.getElementById('root')).render(<App page={page} query={new URLSearchParams(location.search)} />);
