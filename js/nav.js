const fetchNav = () => {
  const container = document.querySelector('.main-container');
  if (!container) return;

  if (container.querySelector('#main_nav')) return;

  const nav = document.createElement('nav');
  nav.id = 'main_nav';
  container.prepend(nav);

  fetch('/components/main_navigation.html')
    .then(r => r.text())
    .then(html => {
      nav.innerHTML = html;

      const links = nav.querySelectorAll('a');
      const currentPath = window.location.pathname.replace(/^\/|\/$/g, '');
      const currentSegment = currentPath.split('/')[0];

      links.forEach(link => {
        const href = link.getAttribute('href');
        if (!href) return;

        const isAnchor = href.startsWith('#');

        if (isAnchor && window.location.pathname !== '/') {
          link.href = 'https://pedropro.pt' + href;
        }

        const linkName = href
          .replace(/\.html$/, '')
          .replace(/^\.?\//, '');

        if (!isAnchor) {
          if (
            (currentSegment === '' && (linkName === '' || linkName === 'index')) ||
            currentSegment === linkName
          ) {
            link.setAttribute('aria-current', 'page');
            link.classList.add('nav-current');
          }
        }
      });

      nav.classList.add('main-nav', 'show');
    })
    .catch(err => {
      console.error('Failed to load nav:', err);
      nav.classList.add('main-nav', 'show');
    });
};

document.addEventListener('DOMContentLoaded', fetchNav);
