/* const nav = document.getElementById('main_nav');

fetch('/components/main_navigation.html')
  .then(r => r.text())
  .then(html => {
    nav.innerHTML = html;

    const links = nav.querySelectorAll('a');
    const currentPath = window.location.pathname.replace(/^\/|\/$/g, ''); // remove leading/trailing slash
    const currentSegment = currentPath.split('/')[0]; // first segment
    // console.log(currentSegment);

    links.forEach(link => {
      const href = link.getAttribute('href');
      if (!href) return;

      const isAnchor = href.startsWith('#');

      // Rewrite anchors on subpages
      if (isAnchor && window.location.pathname !== '/') {
        link.href = 'https://pedropro.pt' + href;
      }

      // Determine link name (remove .html)
      const linkName = href.replace(/\.html$/, '').replace(/^\.?\//, ''); 

      // Apply aria-current
      if (!isAnchor) {
        if ((currentSegment === '' && (linkName === '' || linkName === 'index')) || // Home
            currentSegment === linkName) { // other pages
          link.setAttribute('aria-current', 'page');
          link.classList.add('nav-current');
        }
      }
    });

    nav.classList.add('show');
  })
  .catch(err => {
    console.error('Failed to load nav:', err);
    nav.classList.add('show');
  });

 */

// Tab open close Homepage
const skillsetTab = document.getElementById("skillset-tab");
const aboutMeTab = document.getElementById("about-me-tab");
const skillSetMenu = document.getElementById("skillset");
const aboutMeMenu = document.getElementById("about-me");
const closeSkillset = document.getElementById("close-skillset");
const closeAboutMe = document.getElementById("close-aboutme");

if (skillsetTab && aboutMeTab && skillSetMenu && aboutMeMenu && closeSkillset && closeAboutMe) {
  skillsetTab.addEventListener("click", function() {
    if (skillSetMenu.style.maxHeight) {
      skillSetMenu.style.maxHeight = null;
      skillsetTab.classList.remove("open");
      skillSetMenu.classList.remove("line");
      aboutMeTab.classList.remove("open");
    } else {
      skillSetMenu.style.maxHeight = skillSetMenu.scrollHeight + "px";
      skillsetTab.classList.add("open");
      skillSetMenu.classList.add("line");
      aboutMeMenu.style.maxHeight = null;
      aboutMeMenu.classList.remove("line");
      aboutMeTab.classList.remove("open");
    }
  });

  aboutMeTab.addEventListener("click", function() {
    if (aboutMeMenu.style.maxHeight) {
      aboutMeMenu.style.maxHeight = null;
      aboutMeTab.classList.remove("open");
      aboutMeMenu.classList.remove("line");
      skillsetTab.classList.remove("open");
    } else {
      aboutMeMenu.style.maxHeight = aboutMeMenu.scrollHeight + "px";
      aboutMeTab.classList.add("open");
      aboutMeMenu.classList.add("line");
      skillSetMenu.style.maxHeight = null;
      skillSetMenu.classList.remove("line");
      skillsetTab.classList.remove("open");
    }
  });

  closeSkillset.addEventListener("click", function() {
    if (skillSetMenu.style.maxHeight) {
      skillSetMenu.style.maxHeight = null;
      skillsetTab.classList.remove("open");
      skillSetMenu.classList.remove("line");
      skillsetTab.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });

  closeAboutMe.addEventListener("click", function() {
    if (aboutMeMenu.style.maxHeight) {
      aboutMeMenu.style.maxHeight = null;
      aboutMeTab.classList.remove("open");
      aboutMeMenu.classList.remove("line");
      aboutMeTab.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });
}

// end Tab close open Homepage

const categories = document.querySelectorAll('.category');
const subItems = document.querySelectorAll('.sub-items');

if (!window.location.pathname.endsWith('index.html')) {
  categories.forEach(category => {
    category.addEventListener('click', () => {
      // get the next sibling element
      let nextSibling = category.nextElementSibling;
      while (nextSibling && !nextSibling.classList.contains('category')) {
        // if the next sibling is a sub-item, toggle the tap class
        if (nextSibling.classList.contains('sub-items')) {
          nextSibling.classList.toggle('tap');
        }
        nextSibling = nextSibling.nextElementSibling;
      }

      // add the nav-current class to the category
      category.classList.toggle('nav-current');
    });
  });
}

// Carousel
const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox.querySelector('.lightbox-img');
const closeBtn = lightbox.querySelector('.close');
const lbPrev = lightbox.querySelector('.lb-leftArrow');
const lbNext = lightbox.querySelector('.lb-rightArrow');

let activeGallery = null;
let activeSlides = [];
let activeIndex = 0;

function addSwipe(element, { onLeft, onRight }) {
  let startX = null;

  element.addEventListener('touchstart', e => {
    startX = e.changedTouches[0].screenX;
  }, { passive: true });

  element.addEventListener('touchend', e => {
    if (startX === null) return;

    const endX = e.changedTouches[0].screenX;
    const diff = startX - endX;

    if (diff > 50 && onLeft) onLeft();       // swipe left
    if (diff < -50 && onRight) onRight();    // swipe right

    startX = null;
  });
}

function initGallery(gallery) {
  const slides = gallery.querySelectorAll('.slideImage');
  const leftArrow = gallery.querySelector('.leftArrow');
  const rightArrow = gallery.querySelector('.rightArrow');
  const pagination = gallery.querySelector('.pagination');

  let slideIndex = 0;

  // ---- Pagination build ----
  const dots = [];

  slides.forEach((_, i) => {
    const dot = document.createElement('span');
    dot.addEventListener('click', () => {
      slideIndex = i;
      showSlide(slideIndex);
    });
    pagination.appendChild(dot);
    dots.push(dot);
  });

  function updatePagination() {
    dots.forEach((d, i) => {
      d.classList.toggle('active', i === slideIndex);
    });
  }

  function showSlide(n) {
    slides.forEach(s => s.style.display = 'none');
    slides[n].style.display = 'flex';
    updatePagination();
  }

  showSlide(slideIndex);

  function prev() {
    slideIndex = (slideIndex - 1 + slides.length) % slides.length;
    showSlide(slideIndex);
  }

  function next() {
    slideIndex = (slideIndex + 1) % slides.length;
    showSlide(slideIndex);
  }

  leftArrow.addEventListener('click', prev);
  rightArrow.addEventListener('click', next);

  // Swipe support
  addSwipe(gallery, { onLeft: next, onRight: prev });

  // ---- Open lightbox ----
  slides.forEach((slide, i) => {
    slide.querySelector('img').addEventListener('click', () => {
      activeGallery = gallery;
      activeSlides = slides;
      activeIndex = i;

      lightbox.style.display = 'flex';
      updateLightbox();
    });
  });

  function syncFromLightbox() {
    slideIndex = activeIndex;
    showSlide(slideIndex);
  }

  return { syncFromLightbox };
}


const galleryInstances = [];

document.querySelectorAll('.gallerySlide').forEach(gallery => {
  galleryInstances.push(initGallery(gallery));
});

function updateLightbox() {
  lightboxImg.src = activeSlides[activeIndex].querySelector('img').src;
}

lbPrev.addEventListener('click', e => {
  e.stopPropagation();
  activeIndex = (activeIndex - 1 + activeSlides.length) % activeSlides.length;
  updateLightbox();
});

lbNext.addEventListener('click', e => {
  e.stopPropagation();
  activeIndex = (activeIndex + 1) % activeSlides.length;
  updateLightbox();
});

function closeLightbox() {
  lightbox.style.display = 'none';

  galleryInstances.forEach(g => {
    if (g.syncFromLightbox) g.syncFromLightbox();
  });
}

closeBtn.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', e => {
  if (lightbox.style.display === 'flex') {
    if (e.key === 'ArrowRight') {
      activeIndex = (activeIndex + 1) % activeSlides.length;
      updateLightbox();
    } else if (e.key === 'ArrowLeft') {
      activeIndex = (activeIndex - 1 + activeSlides.length) % activeSlides.length;
      updateLightbox();
    } else if (e.key === 'Escape') {
      closeLightbox();
    }
  }
});

addSwipe(lightbox, {
  onLeft: () => {
    activeIndex = (activeIndex + 1) % activeSlides.length;
    updateLightbox();
  },
  onRight: () => {
    activeIndex = (activeIndex - 1 + activeSlides.length) % activeSlides.length;
    updateLightbox();
  }
});
