document.addEventListener("DOMContentLoaded", () => {

  /* =========================================
     01. SELECT HTML ELEMENTS
  ========================================= */

  const header = document.getElementById("header");

  const menuToggle = document.getElementById("menuToggle");

  const navLinks = document.getElementById("navLinks");

  const links = document.querySelectorAll(".nav-link");

  const sections = document.querySelectorAll(
    "main section[id]"
  );

  const currentYear = document.getElementById("currentYear");

  const timeline = document.getElementById(
    "educationTimeline"
  );

  const timelineProgress = document.getElementById(
    "timelineProgress"
  );

  const timelineItems = document.querySelectorAll(
    ".timeline-item"
  );

  const revealElements = document.querySelectorAll(
    ".reveal"
  );

  const nameElements = document.querySelectorAll(
    ".animated-name"
  );

  const role = document.querySelector(".puzzle-role");

  const roleParts = document.querySelectorAll(
    ".puzzle-role [data-final]"
  );

  const description = document.getElementById(
    "typingDescription"
  );


  /* Check accessibility preference */

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;


  /* =========================================
     02. CURRENT YEAR
  ========================================= */

  if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

  }


  /* =========================================
     03. MOBILE NAVIGATION
  ========================================= */

  function openMenu() {

    if (!menuToggle || !navLinks) {
      return;
    }

    navLinks.classList.add("show");

    menuToggle.classList.add("active");

    menuToggle.setAttribute(
      "aria-expanded",
      "true"
    );

    menuToggle.setAttribute(
      "aria-label",
      "Close navigation menu"
    );

    document.body.classList.add("menu-open");

  }


  function closeMenu() {

    if (!menuToggle || !navLinks) {
      return;
    }

    navLinks.classList.remove("show");

    menuToggle.classList.remove("active");

    menuToggle.setAttribute(
      "aria-expanded",
      "false"
    );

    menuToggle.setAttribute(
      "aria-label",
      "Open navigation menu"
    );

    document.body.classList.remove("menu-open");

  }


  function toggleMenu() {

    if (!navLinks) {
      return;
    }

    const isOpen = navLinks.classList.contains("show");

    if (isOpen) {

      closeMenu();

    } else {

      openMenu();

    }

  }


  /* Open and close mobile menu */

  menuToggle?.addEventListener("click", toggleMenu);


  /* Close menu when clicking a navigation link */

  links.forEach((link) => {

    link.addEventListener("click", closeMenu);

  });


  /* Close menu when clicking outside */

  document.addEventListener("click", (event) => {

    if (!menuToggle || !navLinks) {
      return;
    }

    const menuIsOpen = navLinks.classList.contains("show");

    const clickedInsideMenu = navLinks.contains(
      event.target
    );

    const clickedMenuButton = menuToggle.contains(
      event.target
    );

    if (
      menuIsOpen &&
      !clickedInsideMenu &&
      !clickedMenuButton
    ) {

      closeMenu();

    }

  });


  /* Close menu using Escape key */

  document.addEventListener("keydown", (event) => {

    if (
      event.key === "Escape" &&
      navLinks?.classList.contains("show")
    ) {

      closeMenu();

      menuToggle?.focus();

    }

  });


  /* Close mobile menu when switching to desktop */

  window.addEventListener("resize", () => {

    if (window.innerWidth > 850) {

      closeMenu();

    }

  });


  /* =========================================
     04. NAVBAR SCROLL EFFECT
  ========================================= */

  function updateHeader() {

    if (!header) {
      return;
    }

    if (window.scrollY > 20) {

      header.classList.add("scrolled");

    } else {

      header.classList.remove("scrolled");

    }

  }


  /* =========================================
     05. ACTIVE NAVIGATION LINK
  ========================================= */

  function updateActiveLink() {

    const scrollPosition = window.scrollY;

    const viewportHeight = window.innerHeight;

    const documentHeight =
      document.documentElement.scrollHeight;

    const atBottom =
      scrollPosition + viewportHeight >=
      documentHeight - 5;

    let activeSection = "Home";


    /* Highlight Contact when reaching bottom */

    if (atBottom) {

      activeSection = "Contact";

    } else {

      const activationPoint = Math.min(
        viewportHeight * 0.35,
        250
      );


      /* Find the current visible section */

      sections.forEach((section) => {

        const sectionPosition =
          section.getBoundingClientRect();

        if (sectionPosition.top <= activationPoint) {

          activeSection = section.id;

        }

      });


      /* Contact section visibility */

      const contact = document.getElementById(
        "Contact"
      );

      if (contact) {

        const contactPosition =
          contact.getBoundingClientRect();

        const visibleHeight = Math.max(

          0,

          Math.min(
            contactPosition.bottom,
            viewportHeight
          ) -

          Math.max(
            contactPosition.top,
            0
          )

        );

        if (
          visibleHeight > viewportHeight * 0.45 &&
          contactPosition.top < viewportHeight * 0.6
        ) {

          activeSection = "Contact";

        }

      }

    }


    /* Apply active class to current link */

    links.forEach((link) => {

      const linkAddress = link.getAttribute("href");

      const isActive =
        linkAddress === `#${activeSection}`;

      link.classList.toggle("active", isActive);

      if (isActive) {

        link.setAttribute(
          "aria-current",
          "location"
        );

      } else {

        link.removeAttribute("aria-current");

      }

    });

  }


  /* =========================================
     06. SCROLL REVEAL ANIMATION
  ========================================= */

  function initializeScrollReveal() {

    const animatedElements = [

      ...revealElements,

      ...timelineItems

    ];


    /* Show everything if animations are disabled */

    if (
      reducedMotion ||
      !("IntersectionObserver" in window)
    ) {

      animatedElements.forEach((element) => {

        element.classList.add("visible");

      });

      return;

    }


    /* Enable animations only when JavaScript works */

    document.body.classList.add(
      "animations-enabled"
    );


    /* Observe elements entering the screen */

    const revealObserver = new IntersectionObserver(

      (entries, observer) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

          }

        });

      },

      {

        threshold: 0.08,

        rootMargin: "0px 0px -25px 0px"

      }

    );


    animatedElements.forEach((element) => {

      revealObserver.observe(element);

    });

  }


  initializeScrollReveal();


  /* =========================================
     07. EDUCATION TIMELINE PROGRESS
  ========================================= */

  function updateTimelineProgress() {

    if (!timeline || !timelineProgress) {
      return;
    }


    if (reducedMotion) {

      timelineProgress.style.height = "100%";

      return;

    }


    const timelinePosition =
      timeline.getBoundingClientRect();


    if (timelinePosition.height <= 0) {
      return;
    }


    const progress = (

      window.innerHeight * 0.65 -

      timelinePosition.top

    ) / timelinePosition.height;


    const percentage = Math.min(

      100,

      Math.max(0, progress * 100)

    );


    timelineProgress.style.height =
      `${percentage}%`;

  }


  /* =========================================
     08. HOME ANIMATION SETTINGS
  ========================================= */

  /*
      All animation values are in milliseconds.

      Smaller numbers create faster animations.
  */

  const NAME_DURATION = 1000;

  const NAME_LETTER_ANIMATION = 250;

  const PUZZLE_DURATION = 1200;

  const PUZZLE_START = 1050;

  const TYPING_START = 2300;

  const TYPING_SPEED = 9;

  const SCRAMBLE_SPEED = 35;


  const alphabet =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";


  /* Store original description before animation */

  const fullDescription = description

    ? description.textContent
      .replace(/\s+/g, " ")
      .trim()

    : "";


  /* =========================================
     09. NAME ANIMATION
  ========================================= */

  function animateName() {

    const allLetters = [];


    nameElements.forEach((element) => {

      const text = element.dataset.text || "";

      element.textContent = "";


      for (const character of text) {

        const letter = document.createElement(
          "span"
        );

        letter.className = "name-letter";


        if (character === " ") {

          letter.classList.add("space");

          letter.textContent = "\u00A0";

        } else {

          letter.textContent = character;

        }


        element.appendChild(letter);

        allLetters.push(letter);

      }

    });


    const totalLetters = allLetters.length;


    let delayBetweenLetters = 0;


    if (totalLetters > 1) {

      delayBetweenLetters = (

        NAME_DURATION -

        NAME_LETTER_ANIMATION

      ) / (totalLetters - 1);

    }


    allLetters.forEach((letter, index) => {

      const delay = Math.round(
        index * delayBetweenLetters
      );

      letter.style.setProperty(

        "--letter-delay",

        `${delay}ms`

      );

    });

  }


  /* =========================================
     10. MERN STACK PUZZLE ANIMATION
  ========================================= */

  function animatePuzzle() {

    if (!role || roleParts.length === 0) {
      return;
    }


    const finalTexts = Array.from(roleParts).map(

      (element) => element.dataset.final || ""

    );


    role.classList.add("is-animating");


    const startTime = performance.now();

    let lastFrame = 0;


    function scramble(currentTime) {

      const elapsedTime = currentTime - startTime;


      const progress = Math.min(

        elapsedTime / PUZZLE_DURATION,

        1

      );


      if (
        currentTime - lastFrame >= SCRAMBLE_SPEED ||
        progress === 1
      ) {

        lastFrame = currentTime;


        roleParts.forEach((element, partIndex) => {

          const finalText = finalTexts[partIndex];


          const revealedCount = Math.floor(

            finalText.length * progress

          );


          let output = "";


          for (
            let index = 0;
            index < finalText.length;
            index++
          ) {

            if (
              index < revealedCount ||
              progress === 1
            ) {

              output += finalText[index];

            } else {

              const randomIndex = Math.floor(

                Math.random() * alphabet.length

              );

              output += alphabet[randomIndex];

            }

          }


          element.textContent = output;

        });

      }


      if (progress < 1) {

        requestAnimationFrame(scramble);

      } else {

        roleParts.forEach((element, index) => {

          element.textContent = finalTexts[index];

        });


        role.classList.remove("is-animating");

      }

    }


    requestAnimationFrame(scramble);

  }


  /* =========================================
     11. DESCRIPTION TYPING ANIMATION
  ========================================= */

  function animateTyping() {

    if (!description || !fullDescription) {
      return;
    }


    description.textContent = "";

    description.classList.add("is-typing");


    const startTime = performance.now();


    function typeText(currentTime) {

      const elapsedTime = currentTime - startTime;


      const characterCount = Math.floor(

        elapsedTime / TYPING_SPEED

      );


      description.textContent =
        fullDescription.slice(0, characterCount);


      if (characterCount < fullDescription.length) {

        requestAnimationFrame(typeText);

      } else {

        description.textContent = fullDescription;

        description.classList.remove("is-typing");

      }

    }


    requestAnimationFrame(typeText);

  }


  /* =========================================
     12. START HOME ANIMATIONS
  ========================================= */

  function startHomeAnimations() {

    /* Skip animations for reduced motion users */

    if (reducedMotion) {

      nameElements.forEach((element) => {

        element.textContent =
          element.dataset.text || "";

      });


      roleParts.forEach((element) => {

        element.textContent =
          element.dataset.final || "";

      });


      if (description) {

        description.textContent = fullDescription;

      }

      return;

    }


    /* Step 1 - Animate full name */

    animateName();


    /* Step 2 - Prepare role animation */

    roleParts.forEach((element) => {

      element.textContent = "";

    });


    /* Step 3 - Prepare description animation */

    if (description) {

      description.setAttribute(
        "aria-label",
        fullDescription
      );

      description.textContent = "";

    }


    /* Step 4 - Start MERN Stack animation */

    setTimeout(() => {

      animatePuzzle();

    }, PUZZLE_START);


    /* Step 5 - Start paragraph typing */

    setTimeout(() => {

      animateTyping();

    }, TYPING_START);

  }


  startHomeAnimations();


  /* =========================================
     13. OPTIMIZED SCROLL HANDLER
  ========================================= */

  let ticking = false;


  function updateOnScroll() {

    updateHeader();

    updateActiveLink();

    updateTimelineProgress();

    ticking = false;

  }


  window.addEventListener(

    "scroll",

    () => {

      if (!ticking) {

        ticking = true;

        requestAnimationFrame(updateOnScroll);

      }

    },

    {

      passive: true

    }

  );


  /* Update when screen size changes */

  window.addEventListener("resize", updateOnScroll);


  /* Initial website state */

  updateOnScroll();


  /* Update after all images finish loading */

  window.addEventListener("load", updateOnScroll);

});