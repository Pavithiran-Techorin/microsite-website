// JavaScript for the sample website

// Wait for DOM to be fully loaded
document.addEventListener("DOMContentLoaded", function () {
  // Smooth scrolling for anchor links
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
        });
      }
    });
  });

  // Contact form handling
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      // Get form data
      const formData = new FormData(this);
      const name = formData.get("name");
      const email = formData.get("email");
      const subject = formData.get("subject");
      const message = formData.get("message");

      // Simple validation
      if (!name || !email || !subject || !message) {
        alert("Please fill in all required fields.");
        return;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert("Please enter a valid email address.");
        return;
      }

      // Simulate form submission
      alert(
        `Thank you, ${name}! Your message has been sent. We'll get back to you soon.`
      );

      // Reset form
      this.reset();
    });
  }

  // Add animation to feature cards on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Observe feature cards and service items
  const animatedElements = document.querySelectorAll(
    ".feature-card, .service-item, .about-section"
  );
  animatedElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });

  // CTA button click handler
  const ctaButtons = document.querySelectorAll(".cta-button");
  ctaButtons.forEach((button) => {
    if (button.type !== "submit") {
      button.addEventListener("click", function () {
        // Navigate to contact page
        window.location.href = "contact.html";
      });
    }
  });

  // Add active class to current navigation item
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll(".nav-links a");
  navLinks.forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.style.color = "#3498db";
      link.style.fontWeight = "bold";
    }
  });

  // Mobile menu toggle (for future enhancement)
  const mobileMenuToggle = document.createElement("button");
  mobileMenuToggle.classList.add("mobile-menu-toggle");
  mobileMenuToggle.innerHTML = "☰";
  mobileMenuToggle.style.display = "none";
  mobileMenuToggle.style.background = "none";
  mobileMenuToggle.style.border = "none";
  mobileMenuToggle.style.color = "white";
  mobileMenuToggle.style.fontSize = "1.5rem";
  mobileMenuToggle.style.cursor = "pointer";

  // Add mobile menu toggle to navigation
  const nav = document.querySelector("nav");
  if (nav) {
    nav.appendChild(mobileMenuToggle);
  }

  // Show/hide mobile menu toggle based on screen size
  function checkScreenSize() {
    if (window.innerWidth <= 768) {
      mobileMenuToggle.style.display = "block";
    } else {
      mobileMenuToggle.style.display = "none";
    }
  }

  // Check screen size on load and resize
  checkScreenSize();
  window.addEventListener("resize", checkScreenSize);

  // Scroll to top functionality
  const scrollToTopBtn = document.createElement("button");
  scrollToTopBtn.innerHTML = "↑";
  scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #3498db;
        color: white;
        border: none;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        font-size: 20px;
        cursor: pointer;
        display: none;
        z-index: 1000;
        transition: background 0.3s ease;
    `;

  document.body.appendChild(scrollToTopBtn);

  // Show/hide scroll to top button
  window.addEventListener("scroll", function () {
    if (window.pageYOffset > 300) {
      scrollToTopBtn.style.display = "block";
    } else {
      scrollToTopBtn.style.display = "none";
    }
  });

  // Scroll to top when button is clicked
  scrollToTopBtn.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  // Hover effect for scroll to top button
  scrollToTopBtn.addEventListener("mouseenter", function () {
    this.style.background = "#2980b9";
  });

  scrollToTopBtn.addEventListener("mouseleave", function () {
    this.style.background = "#3498db";
  });

  console.log("Sample website JavaScript loaded successfully!");
});
