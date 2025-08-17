import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import StroeContextProvider from './Context/StoreContext.jsx'


 ReactDOM.createRoot(document.getElementById('root')).render(
 <BrowserRouter>
 <StroeContextProvider>
      <App />

 </StroeContextProvider>

 </BrowserRouter>
    
  
)
