import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Çevrimdışı çalışma + ana ekrana eklenebilirlik.
// Yalnızca üretim derlemesinde; geliştirme sunucusunda önbellek karışıklığı yaratmasın.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      /* yüklenemezse uygulama normal çalışmaya devam eder */
    });
  });
}
