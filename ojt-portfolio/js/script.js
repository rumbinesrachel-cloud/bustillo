document.addEventListener("DOMContentLoaded", () => {
  /* 1. Mobile Navigation Toggle */
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("open");
      hamburger.textContent = navLinks.classList.contains("open") ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        hamburger.textContent = "☰";
      });
    });
  }

  /* 2. Scroll Reveal Animation (Intersection Observer) */
  const revealElements = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  /* 3. Interactive Project Category Filter (for projects.html) */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  if (filterButtons.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const category = btn.getAttribute("data-filter");

        projectCards.forEach((card) => {
          const cardCategory = card.getAttribute("data-category");
          if (category === "all" || cardCategory === category) {
            card.style.display = "flex";
          } else {
            card.style.display = "none";
          }
        });
      });
    });
  }

  /* 4. Copy Email to Clipboard */
  const copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email") || "kryznabustillo@gmail.com";
      const originalText = copyBtn.textContent;

      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = "✓ Copied: " + email;
      } catch {
        const tempInput = document.createElement("input");
        tempInput.value = email;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
        copyBtn.textContent = "✓ Copied: " + email;
      }

      setTimeout(() => {
        copyBtn.textContent = originalText;
      }, 2500);
    });
  }

  /* 5. Contact Form -> Compose Email to kryznabustillo@gmail.com */
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const senderName = document.getElementById("sender-name")?.value.trim() || "";
      const senderEmail = document.getElementById("sender-email")?.value.trim() || "";
      const senderMessage = document.getElementById("sender-message")?.value.trim() || "";

      const subject = encodeURIComponent(`Portfolio / OJT Inquiry from ${senderName}`);
      const body = encodeURIComponent(
        `Name: ${senderName}\nEmail: ${senderEmail}\n\nMessage:\n${senderMessage}`
      );

      window.location.href = `mailto:kryznabustillo@gmail.com?subject=${subject}&body=${body}`;

      const statusMsg = document.getElementById("form-status");
      if (statusMsg) {
        statusMsg.style.display = "block";
      }
      contactForm.reset();
    });
  }
});