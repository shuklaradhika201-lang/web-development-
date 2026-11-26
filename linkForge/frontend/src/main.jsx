import { StrictMode } from 'react'  //react development tool - It helps identify potential problems in your application. For example, it can expose components that behave incorrectly or have unsafe side effects.
import { createRoot } from 'react-dom/client' // this creates the react rendering root- React needs a place inside the HTML document where it can display the application.
import './index.css' // this import our global css file
import App from './App.jsx' // this is for importing app component  - hink of App.jsx as the main container of our frontend application.Eventually, it will manage which pages and components are displayed.

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// this si for rendering the application 
