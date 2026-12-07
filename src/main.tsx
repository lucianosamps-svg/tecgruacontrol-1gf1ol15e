/* Main entry point for the application - renders the root React component */
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './main.css'
import { registerServiceWorker } from './registerSW'
import { toast } from 'sonner'

import { iniciarVerificacaoVersao } from './services/appUpdateService'

// Registro do Service Worker para PWA em produção ou preview
if (import.meta.env.PROD || window.location.protocol === 'https:') {
  registerServiceWorker({
    onNeedRefresh: () => {
      console.log('[PWA] Nova versão disponível para atualização.')
    },
    onOfflineReady: () => {
      toast.success('TecGrua Control pronto para uso offline!', {
        description: 'Recursos essenciais baixados para acesso em campo.',
      })
    },
  })
}

// Inicia verificação periódica de nova versão via version.json
iniciarVerificacaoVersao()

// @skip-protected: Do not remove. Required for React rendering.
createRoot(document.getElementById('root')!).render(<App />)
