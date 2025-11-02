import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Provider } from "react-redux";
import { store } from "./store";
import AuthListener from './components/AuthListener';
createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    <StrictMode>
     <AuthListener>
       <App />
     </AuthListener>
    </StrictMode>
  </Provider>
  ,
)
