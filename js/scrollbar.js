// Sub-nav sticky
window.addEventListener('load', () => {
  window.onscroll = function() {onTop()};

var navbar = document.querySelector(".sub-nav");
var sticky = navbar.offsetTop;

function onTop() {
  if (window.pageYOffset >= sticky) {
    navbar.classList.add("sticky")
  } else {
    navbar.classList.remove("sticky");
  }
};
});
// end Sub-nav Sticky

// Scrollbar tracker
// Polyfill for browsers with no Scroll-Timeline support
import 'https://rawcdn.githack.com/flackr/scroll-timeline/94866999efe41b3ccba846be7ed37c9313dd880e/dist/scroll-timeline.js';

// Create ScrollTimeline
const myScrollTimeline = new ScrollTimeline({
  source: document.scrollingElement,
  scrollSource: document.scrollingElement, // For legacy implementations
  orientation: 'block',
    scrollOffsets: [
        new CSSUnitValue(0, 'percent'),
        new CSSUnitValue(100, 'percent'),
    ],
});

// Animate Progress Bar on Scroll
document.querySelector(".grow-scroll").animate(
  {
    transform: ["scaleX(0)", "scaleX(1)"]
  },
  { 
    duration: 1, 
    fill: "forwards", 
    timeline: myScrollTimeline 
  }
);

// end Scrollbar tracker

// Dynamic links when scrolling

// for desktops
const observerOptionsDesktop = {
  root: null,
  threshold: 0.29
};

// for mobile devices
const observerOptionsMobile = {
  root: null,
  threshold: 0.08
};

let observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    const id = entry.target.getAttribute('id');
    const link = document.querySelector(`a[href="#${id}"]`);
    if (entry.isIntersecting) {
      link?.setAttribute('aria-current', 'location');
      if (window.innerWidth < 768) {
        const li = link.parentNode;
        const ul = li.parentNode;
        const activeLinkIndex = [...ul.children].indexOf(li);
        const activeLinkOffset = li.offsetWidth / 2 + li.offsetLeft;
        const scrollTo = activeLinkOffset - ul.offsetWidth / 2;
        ul.scroll({
          behavior: 'smooth',
          left: scrollTo,
        });
      }
    } else {
      link?.removeAttribute('aria-current');
    }
  });
}, observerOptionsDesktop);

if (window.innerWidth < 768) {
  observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const id = entry.target.getAttribute('id');
      const link = document.querySelector(`a[href="#${id}"]`);
      if (entry.isIntersecting) {
        link?.setAttribute('aria-current', 'location');
        const li = link.parentNode;
        const ul = li.parentNode;
        const activeLinkIndex = [...ul.children].indexOf(li);
        const activeLinkOffset = li.offsetWidth / 2 + li.offsetLeft;
        const scrollTo = activeLinkOffset - ul.offsetWidth / 2;
        ul.scroll({
          behavior: 'smooth',
          left: scrollTo,
        });
      } else {
        link?.removeAttribute('aria-current');
      }
    });
  }, observerOptionsMobile);
}

const subNav = document.querySelector('.sub-nav');
const subNavHeight = subNav.getBoundingClientRect().height;
const options = {
  rootMargin: `-${subNavHeight}0px 0px 0px 0px`
};

document.querySelectorAll('section[id], article[id]').forEach(section => {
  observer.observe(section);
});

const navLinks = document.querySelectorAll('nav.sub-nav ul li a');
navLinks.forEach(link => {
  link.addEventListener("click", event => {
    navLinks.forEach(link => {
      link.removeAttribute("aria-current", "location");
    });
    link.setAttribute("aria-current", "location");
    const li = link.parentNode;
    const ul = li.parentNode;
    const activeLinkIndex = [...ul.children].indexOf(li);
    const activeLinkOffset = li.offsetWidth / 2 + li.offsetLeft;
    const scrollTo = activeLinkOffset - ul.offsetWidth / 2;
    ul.scroll({
      behavior: 'smooth',
      left: scrollTo,
    });
  });
});

//end Dynamic links when scrolling

// Active links when click to center

let nav = document.querySelector('.sub-nav');

if (nav) {
  let navLinks = document.querySelectorAll('nav.sub-nav ul li a');
  let activeLink = document.querySelector('[aria-current]');
  activeLink.scrollIntoView({ behavior: "auto", inline: "center", block: "end" });

  navLinks.forEach(link => {
    link.addEventListener("click", event => {
      navLinks.forEach(link => {
        link.removeAttribute("aria-current", "location");
      });
      link.setAttribute("aria-current", "location");
      link.scrollIntoView({ behavior: "smooth", inline: "center", block: "end" });
      nav.scrollLeft = link.offsetLeft - (nav.offsetWidth / 2) + (link.offsetWidth / 2);
    });
  });
}

// end Active links when click to center