import React from 'react';
import { createRoot } from 'react-dom/client';
// Bootstrap CSS e JS
import 'bootstrap/dist/css/bootstrap.min.css';       
import 'bootstrap/dist/js/bootstrap.bundle.min.js';   
import './assets/styles/styles.scss';
import App from './App';

createRoot(document.getElementById('root')).render(<App />);