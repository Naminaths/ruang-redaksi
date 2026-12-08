import React from 'react';
import {createRoot} from 'react-dom/client';
import './ui.css';
import './shell.css';
import App from './App.jsx';
import TeamWorkspace from './TeamWorkspace.jsx';
import './theme.css';

const demo = new URLSearchParams(window.location.search).get('mode') === 'demo';
createRoot(document.getElementById('root')).render(demo ? <App/> : <TeamWorkspace/>);
