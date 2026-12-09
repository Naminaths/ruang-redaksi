import React from 'react';
import {createRoot} from 'react-dom/client';
import './ui.css';
import './shell.css';
import App from './App.jsx';
import TeamWorkspace from './TeamWorkspace.jsx';
import './theme.css';
import {allowsPreview} from './preview-origin.js';

const root = createRoot(document.getElementById('root'));
const previewAllowed = allowsPreview(window.location.origin);
if (previewAllowed && new URLSearchParams(window.location.search).get('mode') === 'demo') {
  import('./demo-workspace.js').then(preview => root.render(<App preview={preview}/>));
} else {
  root.render(<TeamWorkspace previewAllowed={previewAllowed}/>);
}
