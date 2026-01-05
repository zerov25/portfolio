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
