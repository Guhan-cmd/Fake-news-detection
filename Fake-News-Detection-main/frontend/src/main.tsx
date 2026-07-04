import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { GoogleOAuthProvider } from '@react-oauth/google'
import './index.css'
import App from './App.tsx'

const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined;
const app = <App />;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {clientId?.trim() ? (
      <GoogleOAuthProvider clientId={clientId}>
        {app}
      </GoogleOAuthProvider>
    ) : app}
  </StrictMode>,
)
