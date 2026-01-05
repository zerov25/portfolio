// Tab open close Homepage

const skillset = document.getElementById("skillset-tab");
const aboutMe = document.getElementById("about-me-tab");
const skillSetMenu = document.getElementById("skillset");
const aboutMeMenu = document.getElementById("about-me");
const closeSkillset = document.getElementById("close-skillset");
const closeAboutMe = document.getElementById("close-aboutme");

skillset.addEventListener("click", function() {
    
    if (skillSetMenu.style.maxHeight) {
      skillSetMenu.style.maxHeight = null;
      skillset.classList.remove("open");
      skillSetMenu.classList.remove("line");
      aboutMe.classList.remove("open");
        
    } else {
      skillSetMenu.style.maxHeight = skillSetMenu.scrollHeight + "px";
      skillset.classList.add("open");
      skillSetMenu.classList.add("line");
      aboutMeMenu.style.maxHeight = null;
      aboutMeMenu.classList.remove("line");
      aboutMe.classList.remove("open");
    }
  });

aboutMe.addEventListener("click", function() {
  
  if (aboutMeMenu.style.maxHeight) {
    aboutMeMenu.style.maxHeight = null;
    aboutMe.classList.remove("open");
    aboutMeMenu.classList.remove("line");
    aboutMe.classList.remove("open");
      
  } else {
    aboutMeMenu.style.maxHeight = aboutMeMenu.scrollHeight + "px";
    aboutMe.classList.add("open");
    aboutMeMenu.classList.add("line");
    skillSetMenu.style.maxHeight = null;  
    skillSetMenu.classList.remove("line");
    skillset.classList.remove("open");
  }
});

closeSkillset.addEventListener("click", function() {
    
    if (skillSetMenu.style.maxHeight) {
      skillSetMenu.style.maxHeight = null;
      skillset.classList.remove("open");
      skillSetMenu.classList.remove("line");
    } 
    });

closeAboutMe.addEventListener("click", function() {

  if (aboutMeMenu.style.maxHeight) {
    aboutMeMenu.style.maxHeight = null;
    aboutMe.classList.remove("open");
    aboutMeMenu.classList.remove("line");
  } 
  });

// end Tab close open Homepage
