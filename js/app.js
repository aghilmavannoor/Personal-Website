// js/app.js - Main Application Router, State Controllers & Event Binding

const App = {
  activeView: "Home",
  countersInitialized: false,

  init() {
    // 1. Setup Navigation Event Listeners
    this.setupNavigation();
    
    // 2. Setup Scroll Progress Indicator
    this.setupScrollProgress();
    
    // 3. Initialize Home Canvas
    if (window.initNeuralNetwork) {
      window.initNeuralNetwork();
    }
    
    // 4. Render Dynamic Component Sections
    this.renderAllSections();
    
    // 5. Initial Navigation based on hash (or fallback to Home)
    const hash = window.location.hash.substring(1);
    const navItems = ["Home", "Research", "Projects", "Publications", "Datasets", "Gallery", "CV", "Contact"];
    const target = navItems.find(n => n.toLowerCase() === hash.toLowerCase()) || "Home";
    this.navigate(target);
    
    // 6. Setup Form Submission
    this.setupContactForm();
    
    // 7. Setup Scroll Reveal Animations
    this.setupScrollReveals();
  },

  setupNavigation() {
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach(link => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const target = link.getAttribute("data-target");
        this.navigate(target);
      });
    });
    
    // Add Esc listener for Lightbox close
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        this.closeLightbox();
        this.closeStatsModal();
      }
    });
  },

  navigate(targetView) {
    if (!targetView) return;
    
    // Slide out old view, slide in new view
    const views = document.querySelectorAll(".page-view");
    views.forEach(view => {
      view.classList.remove("active");
    });
    
    const targetElement = document.getElementById(targetView.toLowerCase() + "-view");
    if (targetElement) {
      targetElement.classList.add("active");
    }
    
    // Update active nav-link
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach(link => {
      if (link.getAttribute("data-target") === targetView) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
    
    // Save history hash
    window.location.hash = targetView.toLowerCase();
    this.activeView = targetView;
    window.scrollTo({ top: 0, behavior: "smooth" });
    
    // Trigger special actions depending on view
    if (targetView === "Home") {
      this.initCounters();
    } else if (targetView === "Research") {
      // Restore standard list view
      document.getElementById("research-list-container").style.display = "block";
      document.getElementById("research-detail-container").style.display = "none";
    } else if (targetView === "Projects") {
      // Restore standard list view
      document.getElementById("projects-list-container").style.display = "block";
      document.getElementById("projects-detail-container").style.display = "none";
    }
    
    // Re-initialize scroll reveal nodes
    setTimeout(() => {
      this.setupScrollReveals();
    }, 50);
  },

  setupScrollProgress() {
    const progressBar = document.getElementById("scroll-progress");
    window.addEventListener("scroll", () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollHeight > 0 ? (window.pageYOffset / scrollHeight) * 100 : 0;
      if (progressBar) {
        progressBar.style.width = progress + "%";
      }
    });
  },

  renderAllSections() {
    // A. Render Profile Details in Hero
    const profile = portfolioData.profile;
    document.getElementById("hero-name").textContent = profile.name;
    document.getElementById("hero-title").textContent = profile.title;
    document.getElementById("hero-tagline").textContent = profile.tagline;
    document.getElementById("hero-statement").textContent = profile.statement;
    
    // Fill social hrefs
    document.getElementById("social-github").href = profile.github;
    document.getElementById("social-linkedin").href = profile.linkedin;
    document.getElementById("social-email").href = `mailto:${profile.email}`;
    
    // B. Render Statistics grid
    const statsContainer = document.getElementById("stats-container");
    if (statsContainer) {
      statsContainer.innerHTML = portfolioData.stats.map((s, idx) => `
        <div class="glass-panel stat-card reveal-on-scroll reveal-delay-${(idx % 4) + 1}" onclick="App.showStatsModal(${idx})">
          <div class="stat-value" data-target-val="${s.value}">${s.suffix}</div>
          <div class="stat-label">${s.label}</div>
        </div>
      `).join("");
    }
    
    // C. Render Research Grid
    const researchGrid = document.getElementById("research-grid");
    if (researchGrid) {
      researchGrid.innerHTML = portfolioData.research.map((r, idx) => UIComponents.renderResearchCard(r, idx)).join("");
    }
    const homeResearchGrid = document.getElementById("home-research-grid");
    if (homeResearchGrid) {
      homeResearchGrid.innerHTML = portfolioData.research.map((r, idx) => UIComponents.renderResearchCard(r, idx)).join("");
    }
    
    // D. Render Projects Grid
    const projectsGrid = document.getElementById("projects-grid");
    if (projectsGrid) {
      projectsGrid.innerHTML = portfolioData.projects.map((p, idx) => UIComponents.renderProjectCard(p, idx)).join("");
    }
    
    // E. Render Publications List
    const pubList = document.getElementById("pub-list");
    if (pubList) {
      pubList.innerHTML = portfolioData.publications.map((p, idx) => UIComponents.renderPublicationItem(p, idx)).join("");
    }

    
    // G. Render Datasets Catalog
    const datasetList = document.getElementById("dataset-list");
    if (datasetList) {
      datasetList.innerHTML = portfolioData.datasets.map((d, idx) => UIComponents.renderDatasetItem(d, idx)).join("");
    }
    


    
    // J. Render Gallery Grid
    const galleryGrid = document.getElementById("gallery-grid");
    if (galleryGrid) {
      galleryGrid.innerHTML = portfolioData.gallery.map((g, idx) => UIComponents.renderGalleryCard(g, idx)).join("");
    }
    
    // K. Render CV Timeline
    const cvContainer = document.getElementById("cv-container");
    if (cvContainer) {
      cvContainer.innerHTML = UIComponents.renderCVTimeline(portfolioData.cv);
    }
  },

  // Counter animation on statistics
  initCounters() {
    // Now driven by scroll reveal, but we can do a fallback check
    if (!window.IntersectionObserver) {
      const valueDivs = document.querySelectorAll(".stat-value");
      valueDivs.forEach(div => this.animateSingleCounter(div));
    }
  },

  animateSingleCounter(div) {
    if (div.classList.contains("counter-done")) return;
    div.classList.add("counter-done");
    
    const target = parseInt(div.getAttribute("data-target-val"), 10);
    const suffix = div.textContent.replace(/[0-9]/g, ""); // Keep only non-digits as suffix
    
    let count = 0;
    const duration = 1200; // ms
    const stepTime = Math.max(Math.floor(duration / target), 15);
    
    const timer = setInterval(() => {
      count += Math.ceil(target / 40); // increment steps
      if (count >= target) {
        div.textContent = target + suffix;
        clearInterval(timer);
      } else {
        div.textContent = count + suffix;
      }
    }, stepTime);
  },

  setupScrollReveals() {
    if (!window.IntersectionObserver) {
      // Fallback: reveal everything immediately if observer isn't supported
      document.querySelectorAll(".reveal-on-scroll").forEach(el => el.classList.add("in-view"));
      return;
    }

    const observerOptions = {
      root: null,
      rootMargin: "0px 0px -50px 0px",
      threshold: 0.05
    };
    
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          if (entry.target.classList.contains("stat-card")) {
            const valDiv = entry.target.querySelector(".stat-value");
            if (valDiv) {
              this.animateSingleCounter(valDiv);
            }
          }
          obs.unobserve(entry.target);
        }
      });
    }, observerOptions);
    
    const revealElements = document.querySelectorAll(".reveal-on-scroll");
    revealElements.forEach(el => observer.observe(el));
  },

  // Research Details Controller
  showResearchDetail(id) {
    const item = portfolioData.research.find(r => r.id === id);
    if (!item) return;
    
    // Switch navigation to Research view first if clicked from elsewhere
    if (this.activeView !== "Research") {
      this.navigate("Research");
    }
    
    const listContainer = document.getElementById("research-list-container");
    const detailContainer = document.getElementById("research-detail-container");
    
    detailContainer.innerHTML = UIComponents.renderResearchDetail(item);
    
    listContainer.style.display = "none";
    detailContainer.style.display = "block";
    window.scrollTo({ top: 0, behavior: "smooth" });
    
    // Trigger scroll reveals for details
    setTimeout(() => {
      this.setupScrollReveals();
    }, 100);
    
    // Render the SVG chart inside the detail page
    setTimeout(() => {
      if (id === "bayesian-cnn-melanoma") {
        ResearchCharts.renderTrainingCurves("detail-chart-container");
      } else if (id === "climate-sst-pinns") {
        ResearchCharts.renderClimateForecastChart("detail-chart-container");
      } else {
        // Explainable AI matrix
        ResearchCharts.renderConfusionMatrix("detail-chart-container");
      }
    }, 50);
  },

  // Project Details Controller
  showProjectDetail(idx) {
    const item = portfolioData.projects[idx];
    if (!item) return;
    
    // Switch navigation to Projects view first if clicked from elsewhere
    if (this.activeView !== "Projects") {
      this.navigate("Projects");
    }
    
    const listContainer = document.getElementById("projects-list-container");
    const detailContainer = document.getElementById("projects-detail-container");
    
    detailContainer.innerHTML = UIComponents.renderProjectDetail(item);
    
    listContainer.style.display = "none";
    detailContainer.style.display = "block";
    window.scrollTo({ top: 0, behavior: "smooth" });
    
    // Trigger scroll reveals for details
    setTimeout(() => {
      this.setupScrollReveals();
    }, 100);
    
    // Render the comparative chart on Project page
    setTimeout(() => {
      if (item.title.toLowerCase().includes("cuda")) {
        const cudaComparison = [
          { name: "Eager PyTorch", value: 28, color: "#9ca3af" },
          { name: "FlashAttention-2", value: 65, color: "#3b82f6" },
          { name: "Our Custom CUDA v2", value: 74, color: "#06b6d4" }
        ];
        ResearchCharts.renderModelComparisons("project-chart-container", cudaComparison);
      } else {
        // Clinical XAI benchmarks
        const xaiComparison = [
          { name: "Grad-CAM Alignment", value: 41, color: "#9ca3af" },
          { name: "Integrated Grads", value: 49, color: "#3b82f6" },
          { name: "Our Guided GIA", value: 68, color: "#06b6d4" }
        ];
        ResearchCharts.renderModelComparisons("project-chart-container", xaiComparison);
      }
    }, 50);
  },



  // Publications Expanders
  togglePubAbstract(idx) {
    const el = document.getElementById(`pub-abstract-${idx}`);
    if (!el) return;
    
    if (el.style.display === "block") {
      el.style.display = "none";
    } else {
      el.style.display = "block";
    }
  },

  toggleBibTeX(idx) {
    const el = document.getElementById(`bibtex-${idx}`);
    if (!el) return;
    
    if (el.style.display === "block") {
      el.style.display = "none";
    } else {
      el.style.display = "block";
    }
  },

  copyCitation(idx) {
    const textEl = document.getElementById(`bibtex-raw-${idx}`);
    if (!textEl) return;
    
    navigator.clipboard.writeText(textEl.textContent.trim()).then(() => {
      const copyBtns = document.querySelectorAll(`.glass-panel.pub-item:nth-child(${idx + 1}) .copy-btn`);
      copyBtns.forEach(btn => {
        const originalText = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => {
          btn.textContent = originalText;
        }, 1500);
      });
    }).catch(err => {
      console.error("Clipboard copy failed", err);
    });
  },

  toggleRepoCode(idx) {
    const el = document.getElementById(`repo-code-${idx}`);
    if (!el) return;
    
    if (el.style.display === "block") {
      el.style.display = "none";
    } else {
      el.style.display = "block";
    }
  },



  // Gallery Lightbox Controller
  openLightbox(idx) {
    const item = portfolioData.gallery[idx];
    if (!item) return;
    
    const lightbox = document.getElementById("gallery-lightbox");
    if (!lightbox) return;
    
    // Insert content
    const figContainer = lightbox.querySelector(".lightbox-figure-container");
    figContainer.innerHTML = UIComponents.generateCardSVG(item.id || 'bayesian-cnn-melanoma');
    
    lightbox.querySelector(".lightbox-title").textContent = item.title;
    lightbox.querySelector(".lightbox-desc").textContent = item.description;
    
    lightbox.style.display = "flex";
  },

  closeLightbox() {
    const lightbox = document.getElementById("gallery-lightbox");
    if (lightbox) {
      lightbox.style.display = "none";
    }
  },

  showStatsModal(idx) {
    const statObj = portfolioData.stats[idx];
    if (!statObj) return;

    const modal = document.getElementById("stats-modal");
    const title = document.getElementById("stats-modal-title");
    const desc = document.getElementById("stats-modal-desc");
    const body = document.getElementById("stats-modal-body");

    if (!modal || !title || !desc || !body) return;

    title.textContent = statObj.label;
    desc.textContent = statObj.description || "";

    // Build the list of links/items
    if (statObj.links && statObj.links.length > 0) {
      body.innerHTML = `
        <ul class="stats-modal-list">
          ${statObj.links.map(link => `
            <li class="stats-modal-item">
              <span class="stats-modal-item-name">${link.name}</span>
              ${link.isInternal ? `
                <a href="${link.url}" class="stats-modal-item-link" onclick="App.handleStatModalNav(event, '${link.url.substring(1)}')">
                  View Section
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="14" height="14" style="stroke-width:2.5;"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"/></svg>
                </a>
              ` : `
                <a href="${link.url}" target="_blank" rel="noopener noreferrer" class="stats-modal-item-link">
                  Visit Link
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="14" height="14" style="stroke-width:2.5;"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"/></svg>
                </a>
              `}
            </li>
          `).join("")}
        </ul>
      `;
    } else {
      body.innerHTML = `<p style="color: var(--text-muted); font-size: 0.9rem;">No further details available.</p>`;
    }

    modal.classList.add("active");
  },

  closeStatsModal() {
    const modal = document.getElementById("stats-modal");
    if (modal) {
      modal.classList.remove("active");
    }
  },

  handleStatModalNav(event, targetSection) {
    event.preventDefault();
    this.closeStatsModal();
    
    // Capitalize target section correctly to match router case
    const targetMap = {
      'home': 'Home',
      'research': 'Research',
      'projects': 'Projects',
      'datasets': 'Datasets',
      'gallery': 'Gallery',
      'cv': 'CV',
      'contact': 'Contact'
    };
    const target = targetMap[targetSection.toLowerCase()] || targetSection;
    this.navigate(target);
  },

  // Contact Page Form
  setupContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;
    
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      
      // Simple visual validation
      const name = document.getElementById("contact-name").value;
      const email = document.getElementById("contact-email").value;
      const message = document.getElementById("contact-message").value;
      const statusEl = document.getElementById("form-status");
      
      if (!name || !email || !message) {
        statusEl.className = "form-status error";
        statusEl.textContent = "Please fill in all diagnostic fields.";
        return;
      }
      
      statusEl.className = "form-status success";
      statusEl.textContent = "Data payload successfully submitted to Aghil M. Thank you.";
      
      form.reset();
      
      setTimeout(() => {
        statusEl.style.display = "none";
      }, 5000);
    });
  }
};

window.App = App;
document.addEventListener("DOMContentLoaded", () => {
  App.init();
});
