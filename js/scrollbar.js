// Sub-nav sticky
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
// end Sub-nav Sticky

// Scrollbar tracker
import 'https://flackr.github.io/scroll-timeline/dist/scroll-timeline.js';

const scrollTracker = document.querySelector(".grow-scroll");

const scrollTrackingTimeline = new ScrollTimeline({
    source: document.scrollingElement,
    origin: "block",
    scrollOffsets: [CSS.percent(20), CSS.percent(100)],
});

scrollTracker.animate(
    {
        width: ["0", "100%"],
    },
    {
        durantion: 1,
        timeline: scrollTrackingTimeline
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
  activeLink.scrollIntoView({ behavior: "smooth", inline: "center", block: "end" });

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

// Int Swiper 

const swiper = new Swiper('.swiper', {
  // Optional parameters
  direction: 'horizontal',
  loop: true,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  //autoplay
  autoplay: {
    delay: 5000,
  },

  //zoom 

  zoom: {
    maxRatio: 2,
  },

});

const swiper2 = new Swiper('.hi-fi-gallery', {
  // Optional parameters
  direction: 'horizontal',
  loop: true,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  //autoplay
  autoplay: {
    delay: 5000,
  },

  //zoom 

  zoom: {
    maxRatio: 2,
  },

});


//end Int swiper