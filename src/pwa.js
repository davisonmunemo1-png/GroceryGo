// Register service worker for PWA functionality
export const registerSW = () => {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js')
        .then((registration) => {
          console.log('SW registered: ', registration)
        })
        .catch((registrationError) => {
          console.log('SW registration failed: ', registrationError)
        })
    })
  }
}

// Check if app can be installed
export const checkInstallPrompt = () => {
  let deferredPrompt

  window.addEventListener('beforeinstallprompt', (e) => {
    // Prevent the mini-infobar from appearing on mobile
    e.preventDefault()
    // Stash the event so it can be triggered later
    deferredPrompt = e
    
    // Show install button or banner
    showInstallPromotion()
  })

  const showInstallPromotion = () => {
    // You can show a custom install button here
    console.log('App can be installed')
  }

  return deferredPrompt
}
