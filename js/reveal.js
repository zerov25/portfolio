// reveal.js
// Purely visual: fade in the page when everything else has loaded
window.addEventListener('load', () => {
  // Add a "ready" class to start the fade-in animation
  setTimeout(() => {document.documentElement.classList.add('ready');
  }, 20);
});

