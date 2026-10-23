import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import { inject } from '@vercel/analytics';
import App from './App';

// Vercel Web Analytics: page views only, no cookies. Does nothing locally.
inject({ mode: process.env.NODE_ENV === 'production' ? 'production' : 'development' });

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);