import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import App from './App.jsx'

// create root
// const root = createRoot(document.querySelector('#root'));
const root = createRoot(document.getElementById('root'));

// render root
root.render(
  <App />
)
