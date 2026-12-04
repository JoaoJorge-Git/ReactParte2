import React from 'react';
import ReactDOM from 'react-dom/client';

import App from './App';
import Note from './components/Note';


const notes = [

  {
    id: 1,
    content: 'HTML é fácil',
    import: true
  },
  {
    id: 2,
    content: 'O navegador só pode executar JavaScript',
    important: false
  },
  {
    id: 3,
    content: 'GET e POST são os métodos mais importantes do protocolo HTTP',
    important: true
  }
]

ReactDOM.createRoot(document.getElementById('root')).render(
  <App notes={notes} />
)
