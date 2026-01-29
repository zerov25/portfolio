const fetchNav = () => {
  const container = document.querySelector('.main-container');
  if (!container) return;

  if (container.querySelector('#main_nav')) return;

  const nav = document.createElement('nav');
  nav.id = 'main_nav';
  container.prepend(nav);

  const hamBTN = document.createElement('button');
  const subNav = document.querySelector('.content-wrapper');

  hamBTN.classList = 'hamBTN';
  for (let i = 0; i < 3; i++) {
  const span = document.createElement('span');
  hamBTN.appendChild(span);
  }
  /* if (subNav){
    subNav.prepend(hamBTN);
  } else */ subNav.prepend(hamBTN);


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

    const triggers = document.querySelectorAll('.hamBTN');
    const subnav = document.querySelector('.sub-nav');

    const activeClass = 'active';
    const overlayClass = 'noScroll';
    const hiddenClass = 'hidden';

    function openMenu(trigger) {
      trigger.classList.add(activeClass);

      // lock scroll
      document.documentElement.style.height = '100%';
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';

      // show nav (if it exists)
      if (nav) nav.classList.add(hiddenClass);

      // create overlay
      if (!document.querySelector(`.${overlayClass}`)) {
        const overlay = document.createElement('div');
        overlay.classList.add(overlayClass);

        overlay.addEventListener('click', () => {
          closeMenu(trigger);
        });

        // choose insertion point
        const anchor = subnav || trigger;
        anchor.after(overlay);
      }
    }

    function closeMenu(trigger) {
      trigger.classList.remove(activeClass);

      // unlock scroll
      document.documentElement.style.height = '';
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';

      // hide nav (if it exists)
      if (nav) nav.classList.remove(hiddenClass);

      // remove overlay
      const overlay = document.querySelector(`.${overlayClass}`);
      if (overlay) overlay.remove();
    }

    triggers.forEach(trigger => {
      trigger.addEventListener('click', () => {
        const isOpen = trigger.classList.contains(activeClass);
        isOpen ? closeMenu(trigger) : openMenu(trigger);
      });
    });
  }

document.addEventListener('DOMContentLoaded', fetchNav);
