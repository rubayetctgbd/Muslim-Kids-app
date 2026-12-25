import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

if (import.meta.env.PROD) {
  let reloading = false;
  const hadController = 'serviceWorker' in navigator && Boolean(navigator.serviceWorker.controller);

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (hadController && !reloading) {
        reloading = true;
        window.location.reload();
      }
    });
  }

  registerSW({
    immediate: true,
    onRegisteredSW(_swUrl, registration) {
      if (!registration) return;
      // Check for newly published website updates when the APK/app returns to foreground
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
          registration.update().catch(() => {});
        }
      });
      // Periodic background update check (every 30 minutes)
      window.setInterval(() => {
        registration.update().catch(() => {});
      }, 30 * 60 * 1000);
    },
  });
} else if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then((registrations) => {
    for (const registration of registrations) {
      registration.unregister().catch(() => {});
    }
  }).catch(() => {});
  if ('caches' in window) {
    caches.keys().then((keys) => {
      for (const key of keys) {
        if (
          key.includes('workbox') ||
          key.includes('noorani-live-api-cache') ||
          key.includes('muslim-kids-')
        ) {
          caches.delete(key).catch(() => {});
        }
      }
    }).catch(() => {});
  }
}

createRoot(document.getElementById('root')!).render(<App />);
