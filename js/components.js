// js/components.js - Reusable UI Components & Dynamic Content Renderers

const UIComponents = {
  // SVG templates for icons
  icons: {
    arrowRight: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"/></svg>`,
    arrowLeft: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"/></svg>`,
    externalLink: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"/></svg>`,
    star: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499c.196-.612 1.05-.612 1.246 0l1.966 6.047a1 1 0 00.95.69h6.364c.59 0 .84.757.385 1.156l-5.148 3.73a1 1 0 00-.364 1.118l1.967 6.047c.196.612-.552 1.155-1.048.773l-5.149-3.73a1 1 0 00-1.176 0l-5.149 3.73c-.496.382-1.244-.161-1.048-.773l1.966-6.047a1 1 0 00-.364-1.118l-5.149-3.73c-.456-.399-.205-1.156.385-1.156h6.364a1 1 0 00.95-.69l1.966-6.047z"/></svg>`,
    code: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5"/></svg>`,
    database: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75m-16.5-3.75v3.75"/></svg>`,
    paper: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"/></svg>`,
    academic: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.62 48.62 0 0112 20.904a48.62 48.62 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M12 13.49v.01"/></svg>`,
    work: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M20.25 14.15v4.25c0 .621-.504 1.125-1.125 1.125H4.875c-.621 0-1.125-.504-1.125-1.125v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.45.258-.717.258H3.75c-.266 0-.523-.093-.717-.258m16.5 0a2.18 2.18 0 01.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.11 48.11 0 00-3.413-.387m0 0A4.125 4.125 0 0013.5 3h-3a4.125 4.125 0 00-3.75 3.562m9 0H7.5m9 0a48.667 48.667 0 00-9 0"/></svg>`,
    award: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.504-1.125-1.125-1.125h-6.75c-.621 0-1.125.504-1.125 1.125v3.375m9 0h-9m9-11.25a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`,
    play: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z"/></svg>`
  },

  // Dynamic placeholders using themed SVGs
  generateCardSVG(type) {
    if (type === "bayesian-cnn-melanoma") {
      return `
        <div class="graphic-3d-wrap">
          <div class="layer-3d layer-float-base">
            <svg viewBox="0 0 400 200" style="overflow:visible; width:100%; height:100%;">
              <path d="M 80,100 L 200,45 L 320,100 L 200,155 Z" fill="rgba(255,255,255,0.01)" stroke="rgba(255,255,255,0.05)" stroke-width="1.5"/>
              <g opacity="0.3">
                <circle cx="140" cy="90" r="3" fill="#cbd5e1"/>
                <circle cx="170" cy="75" r="3" fill="#cbd5e1"/>
                <circle cx="200" cy="65" r="3" fill="#cbd5e1"/>
                <circle cx="230" cy="75" r="3" fill="#cbd5e1"/>
                <circle cx="260" cy="90" r="3" fill="#cbd5e1"/>
                <circle cx="230" cy="115" r="3" fill="#cbd5e1"/>
                <circle cx="200" cy="125" r="3" fill="#cbd5e1"/>
                <circle cx="170" cy="115" r="3" fill="#cbd5e1"/>
              </g>
            </svg>
          </div>
          <div class="layer-3d layer-float-mid">
            <svg viewBox="0 0 400 200" style="overflow:visible; width:100%; height:100%;">
              <path d="M 80,100 L 200,45 L 320,100 L 200,155 Z" fill="rgba(79,70,229,0.04)" stroke="rgba(99,102,241,0.25)" stroke-width="1.5"/>
              <line x1="160" y1="100" x2="200" y2="70" stroke="rgba(99,102,241,0.4)" stroke-width="1"/>
              <line x1="160" y1="100" x2="200" y2="120" stroke="rgba(59,130,246,0.4)" stroke-width="1"/>
              <line x1="200" y1="70" x2="240" y2="100" stroke="rgba(99,102,241,0.4)" stroke-width="1"/>
              <line x1="200" y1="120" x2="240" y2="100" stroke="rgba(59,130,246,0.4)" stroke-width="1"/>
              <circle cx="160" cy="100" r="5" fill="#3b82f6" style="filter: drop-shadow(0 0 5px #3b82f6);"/>
              <circle cx="200" cy="70" r="5" fill="#4f46e5" style="filter: drop-shadow(0 0 5px #4f46e5);"/>
              <circle cx="200" cy="120" r="5" fill="#3b82f6" style="filter: drop-shadow(0 0 5px #3b82f6);"/>
              <circle cx="240" cy="100" r="5" fill="#4f46e5" style="filter: drop-shadow(0 0 5px #4f46e5);"/>
            </svg>
          </div>
          <div class="layer-3d layer-float-top">
            <svg viewBox="0 0 400 200" style="overflow:visible; width:100%; height:100%;">
              <rect x="182" y="52" width="36" height="36" rx="4" fill="none" stroke="#ef4444" stroke-width="1.5" style="filter: drop-shadow(0 0 3px rgba(239,68,68,0.5));"/>
              <g transform="translate(165, 12)">
                <rect x="0" y="0" width="70" height="18" rx="4" fill="#07090e" stroke="#ef4444" stroke-width="1"/>
                <text x="35" y="12" fill="#ef4444" font-size="8" font-family="monospace" font-weight="bold" text-anchor="middle">Bayesian 94.8%</text>
              </g>
            </svg>
          </div>
        </div>
      `;
    }
    if (type === "climate-sst-pinns") {
      return `
        <div class="graphic-3d-wrap">
          <div class="layer-3d layer-float-base">
            <svg viewBox="0 0 400 200" style="overflow:visible; width:100%; height:100%;">
              <path d="M 80,100 L 200,45 L 320,100 L 200,155 Z" fill="rgba(255,255,255,0.01)" stroke="rgba(255,255,255,0.05)" stroke-width="1.5"/>
              <g opacity="0.15">
                <line x1="140" y1="72" x2="260" y2="128" stroke="#cbd5e1" stroke-width="1"/>
                <line x1="140" y1="128" x2="260" y2="72" stroke="#cbd5e1" stroke-width="1"/>
              </g>
            </svg>
          </div>
          <div class="layer-3d layer-float-mid">
            <svg viewBox="0 0 400 200" style="overflow:visible; width:100%; height:100%;">
              <path d="M 80,100 L 200,45 L 320,100 L 200,155 Z" fill="rgba(59,130,246,0.04)" stroke="rgba(59,130,246,0.15)" stroke-width="1.5"/>
              <path d="M 120,95 Q 160,75 200,95 T 280,95" fill="none" stroke="#3b82f6" stroke-width="2.5" style="filter: drop-shadow(0 0 5px #3b82f6);"/>
              <path d="M 120,110 Q 160,90 200,110 T 280,110" fill="none" stroke="#4f46e5" stroke-width="1.5" style="filter: drop-shadow(0 0 3px #4f46e5);"/>
            </svg>
          </div>
          <div class="layer-3d layer-float-top">
            <svg viewBox="0 0 400 200" style="overflow:visible; width:100%; height:100%;">
              <defs>
                <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#10b981" />
                </marker>
              </defs>
              <path d="M 150,65 L 170,55" stroke="#10b981" stroke-width="2" marker-end="url(#arrow)"/>
              <path d="M 230,125 L 250,115" stroke="#10b981" stroke-width="2" marker-end="url(#arrow)"/>
              <g transform="translate(130, 15)">
                <rect x="0" y="0" width="140" height="20" rx="4" fill="#07090e" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
                <text x="70" y="13" fill="#cbd5e1" font-size="8" font-family="monospace" text-anchor="middle">∂T/∂t + u•∇T = κ∇²T</text>
              </g>
            </svg>
          </div>
        </div>
      `;
    }
    if (type === "explainable-ai-medical") {
      return `
        <div class="graphic-3d-wrap">
          <div class="layer-3d layer-float-base">
            <svg viewBox="0 0 400 200" style="overflow:visible; width:100%; height:100%;">
              <path d="M 80,100 L 200,45 L 320,100 L 200,155 Z" fill="rgba(255,255,255,0.01)" stroke="rgba(255,255,255,0.05)" stroke-width="1.5"/>
              <circle cx="200" cy="100" r="35" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
              <path d="M 175,90 Q 185,85 200,90 T 225,100 T 215,115 T 185,110 Z" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
            </svg>
          </div>
          <div class="layer-3d layer-float-mid">
            <svg viewBox="0 0 400 200" style="overflow:visible; width:100%; height:100%;">
              <path d="M 80,100 L 200,45 L 320,100 L 200,155 Z" fill="rgba(79,70,229,0.04)" stroke="rgba(79,70,229,0.1)" stroke-width="1.5"/>
              <circle cx="190" cy="95" r="22" fill="#ef4444" fill-opacity="0.25" style="filter: blur(8px);"/>
              <circle cx="215" cy="105" r="16" fill="#3b82f6" fill-opacity="0.25" style="filter: blur(6px);"/>
            </svg>
          </div>
          <div class="layer-3d layer-float-top">
            <svg viewBox="0 0 400 200" style="overflow:visible; width:100%; height:100%;">
              <circle cx="190" cy="95" r="12" fill="none" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="2,2"/>
              <line x1="190" y1="80" x2="190" y2="110" stroke="#ef4444" stroke-width="1"/>
              <line x1="175" y1="95" x2="205" y2="95" stroke="#ef4444" stroke-width="1"/>
              <g transform="translate(135, 12)">
                <rect x="0" y="0" width="130" height="20" rx="4" fill="#07090e" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
                <text x="65" y="13" fill="#cbd5e1" font-size="8" font-family="monospace" text-anchor="middle">Guided GIA Focus</text>
              </g>
            </svg>
          </div>
        </div>
      `;
    }
    // Default systems project card
    return `
      <div class="graphic-3d-wrap">
        <div class="layer-3d layer-float-base">
          <svg viewBox="0 0 400 200" style="overflow:visible; width:100%; height:100%;">
            <path d="M 80,100 L 200,45 L 320,100 L 200,155 Z" fill="rgba(255,255,255,0.01)" stroke="rgba(255,255,255,0.05)" stroke-width="1.5"/>
            <g opacity="0.2">
              <rect x="130" y="80" width="40" height="20" rx="2" fill="none" stroke="#cbd5e1" stroke-width="1"/>
              <rect x="230" y="80" width="40" height="20" rx="2" fill="none" stroke="#cbd5e1" stroke-width="1"/>
            </g>
          </svg>
        </div>
        <div class="layer-3d layer-float-mid">
          <svg viewBox="0 0 400 200" style="overflow:visible; width:100%; height:100%;">
            <path d="M 80,100 L 200,45 L 320,100 L 200,155 Z" fill="rgba(59,130,246,0.04)" stroke="rgba(59,130,246,0.15)" stroke-width="1.5"/>
            <path d="M 160,95 L 200,75 L 240,95 L 200,115 Z" fill="rgba(99,102,241,0.2)" stroke="#4f46e5" stroke-width="1.5" style="filter: drop-shadow(0 0 4px #4f46e5);"/>
          </svg>
        </div>
        <div class="layer-3d layer-float-top">
          <svg viewBox="0 0 400 200" style="overflow:visible; width:100%; height:100%;">
            <g transform="translate(140, 15)">
              <rect x="0" y="0" width="120" height="20" rx="4" fill="#07090e" stroke="#3b82f6" stroke-width="1"/>
              <text x="60" y="13" fill="#cbd5e1" font-size="8" font-family="monospace" text-anchor="middle">Shared Mem Tiling</text>
            </g>
          </svg>
        </div>
      </div>
    `;
  },

  // 1. Featured Research Card Template
  renderResearchCard(item, idx) {
    return `
      <div class="glass-panel research-card reveal-on-scroll reveal-delay-${(idx % 4) + 1}" onclick="App.showResearchDetail('${item.id}')">
        <div class="card-img-placeholder">
          ${this.generateCardSVG(item.id)}
        </div>
        <div class="card-category">${item.category}</div>
        <h3 class="card-title">${item.title}</h3>
        <p class="card-abstract">${item.shortAbstract}</p>
        <div class="tag-list">
          ${item.id === "bayesian-cnn-melanoma" ? '<span class="tag">Variational Inference</span><span class="tag">PyTorch</span><span class="tag">ResNet</span>' : 
            item.id === "climate-sst-pinns" ? '<span class="tag">PINN</span><span class="tag">ConvLSTM</span><span class="tag">PDE constraints</span>' : 
            '<span class="tag">Grad-CAM</span><span class="tag">XAI</span><span class="tag">Pathology</span>'}
        </div>
        <div class="card-footer">
          <span>Read Paper Details</span>
          ${this.icons.arrowRight}
        </div>
      </div>
    `;
  },

  // 2. Full Scientific Research Detail Page
  renderResearchDetail(item) {
    const questionsList = item.questions.map(q => `<li>${q}</li>`).join("");
    return `
      <div class="detail-view">
        <button class="back-btn" onclick="App.navigate('Research')">
          ${this.icons.arrowLeft} Back to Research Overview
        </button>
        
        <div class="detail-header">
          <div class="card-category">${item.category}</div>
          <h1 class="detail-title">${item.title}</h1>
          <div class="detail-meta-grid">
            <div class="detail-meta-item">
              <span class="detail-meta-label">Primary Target</span>
              <span class="detail-meta-val">${item.id === 'bayesian-cnn-melanoma' ? 'Skin Lesion Classification' : item.id === 'climate-sst-pinns' ? 'Sea Surface Temperature Anomalies' : 'Diagnostics Interpretability'}</span>
            </div>
            <div class="detail-meta-item">
              <span class="detail-meta-label">Computation Cluster</span>
              <span class="detail-meta-val">4x NVIDIA H100 GPUs</span>
            </div>
            <div class="detail-meta-item">
              <span class="detail-meta-label">Primary Framework</span>
              <span class="detail-meta-val">PyTorch / CUDA</span>
            </div>
          </div>
        </div>
        
        <div class="detail-body-layout">
          <div class="detail-content">
            <section>
              <h3>Abstract</h3>
              <p>${item.abstract}</p>
            </section>
            
            <section>
              <h3>Motivation</h3>
              <p>${item.motivation}</p>
            </section>
            
            <section>
              <h3>Research Questions</h3>
              <ul>${questionsList}</ul>
            </section>
            
            <section>
              <h3>Methodology & Theory</h3>
              <p>${item.methodology}</p>
            </section>
            
            <section>
              <h3>Model Architecture</h3>
              <p>${item.architectureDesc}</p>
            </section>
            
            <section>
              <h3>Dataset & Preprocessing</h3>
              <p>${item.datasetDesc}</p>
            </section>
            
            <section>
              <h3>Training Pipeline</h3>
              <p>${item.trainingPipeline}</p>
            </section>
            
            <section>
              <h3>Evaluation Metrics & Results</h3>
              <p>${item.results}</p>
              <div id="detail-chart-container" style="margin-top: 2rem; max-width: 550px;"></div>
            </section>
            
            <section>
              <h3>Conclusion</h3>
              <p>${item.conclusion}</p>
            </section>
            
            <section>
              <h3>Future Work</h3>
              <p>${item.futureWork}</p>
            </section>
          </div>
          
          <div class="detail-sidebar">
            <div class="glass-panel" style="padding: 1.5rem;">
              <h4 style="margin-bottom: 1rem; font-family: var(--font-display);">Artifact Repository</h4>
              <div class="detail-actions">
                <a href="${item.paperLink}" class="btn btn-primary">${this.icons.paper} Read Scientific Paper</a>
                <a href="${item.githubLink}" target="_blank" class="btn btn-secondary">${this.icons.code} Open GitHub Source</a>
                <a href="${item.datasetLink}" class="btn btn-secondary">${this.icons.database} Access Dataset</a>
                <a href="${item.demoLink}" class="btn btn-secondary">${this.icons.play} Run Live Demo</a>
              </div>
            </div>
            
            <div class="glass-panel" style="padding: 1.5rem;">
              <h4 style="margin-bottom: 1rem; font-family: var(--font-display);">Performance Index</h4>
              <table style="margin: 0; font-size: 0.8rem;">
                ${Object.entries(item.metrics).map(([key, val]) => `
                  <tr>
                    <td style="padding: 0.5rem 0; font-weight: 500;">${key}</td>
                    <td style="padding: 0.5rem 0; text-align: right; color: var(--accent-cyan); font-family: var(--font-mono);">${val}</td>
                  </tr>
                `).join("")}
              </table>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  // 3. Project Card Template
  renderProjectCard(item, idx) {
    return `
      <div class="glass-panel project-card reveal-on-scroll reveal-delay-${(idx % 4) + 1}" onclick="App.showProjectDetail(${idx})">
        <div class="card-img-placeholder">
          ${this.generateCardSVG(item.title.toLowerCase().includes('cuda') ? 'cuda' : 'xai')}
        </div>
        <div class="card-category">${item.category}</div>
        <h3 class="card-title">${item.title}</h3>
        <p class="card-abstract">${item.problem}</p>
        <div class="tag-list">
          ${item.stack.map(s => `<span class="tag">${s}</span>`).join("")}
        </div>
        <div class="card-footer">
          <span>Explore Architecture & Stats</span>
          ${this.icons.arrowRight}
        </div>
      </div>
    `;
  },

  // 4. Project Detailed View
  renderProjectDetail(item) {
    return `
      <div class="detail-view">
        <button class="back-btn" onclick="App.navigate('Projects')">
          ${this.icons.arrowLeft} Back to Engineering Projects
        </button>
        
        <div class="detail-header">
          <div class="card-category">${item.category}</div>
          <h1 class="detail-title">${item.title}</h1>
          <div class="tag-list" style="margin-top: 1rem;">
            ${item.stack.map(s => `<span class="tag">${s}</span>`).join("")}
          </div>
        </div>
        
        <div class="detail-body-layout">
          <div class="detail-content">
            <section>
              <h3>Problem Statement</h3>
              <p>${item.problem}</p>
            </section>
            
            <section>
              <h3>Implementation Details</h3>
              <p>${item.implementation}</p>
            </section>
            
            <section>
              <h3>Core Features</h3>
              <ul>
                ${item.features.map(f => `<li>${f}</li>`).join("")}
              </ul>
            </section>
            
            <section>
              <h3>Key Performance Benchmarks</h3>
              <div id="project-chart-container" style="margin: 2rem 0; max-width: 480px;"></div>
            </section>
            
            <section>
              <h3>Technical Challenges & Resolutions</h3>
              <p>${item.challenges}</p>
            </section>
            
            <section>
              <h3>Future Improvements</h3>
              <p>${item.futureWork}</p>
            </section>
          </div>
          
          <div class="detail-sidebar">
            <div class="glass-panel" style="padding: 1.5rem;">
              <h4 style="margin-bottom: 1rem; font-family: var(--font-display);">Engineering Repository</h4>
              <div class="detail-actions">
                <a href="${item.github}" target="_blank" class="btn btn-primary">${this.icons.code} Open Source Code</a>
                <a href="${item.docs}" class="btn btn-secondary">${this.icons.paper} Read Documentation</a>
                <a href="${item.demo}" class="btn btn-secondary">${this.icons.play} Run Interactive Demo</a>
              </div>
            </div>
            
            <div class="glass-panel" style="padding: 1.5rem;">
              <h4 style="margin-bottom: 1rem; font-family: var(--font-display);">Performance Stats</h4>
              <table style="margin: 0; font-size: 0.8rem;">
                ${Object.entries(item.metrics).map(([key, val]) => `
                  <tr>
                    <td style="padding: 0.5rem 0; font-weight: 500;">${key}</td>
                    <td style="padding: 0.5rem 0; text-align: right; color: var(--accent-cyan); font-family: var(--font-mono);">${val}</td>
                  </tr>
                `).join("")}
              </table>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  // 5. Academic Publication Item Template
  renderPublicationItem(item, idx) {
    return `
      <div class="glass-panel pub-item reveal-on-scroll reveal-delay-${(idx % 3) + 1}">
        <span class="pub-year-badge">${item.year}</span>
        <div class="card-category">Research Paper</div>
        <h3 class="pub-title">${item.title}</h3>
        <div class="pub-authors">${item.authors}</div>
        <div class="pub-venue">${item.venue}</div>
        
        <button class="pub-btn pub-btn-secondary" onclick="App.togglePubAbstract(${idx})">
          Abstract Details
        </button>
        
        <div class="pub-abstract-exp" id="pub-abstract-${idx}">
          <p style="margin: 0; font-size: 0.9rem; line-height: 1.6;">${item.abstract}</p>
        </div>
        
        <div class="pub-actions" style="margin-top: 1.25rem;">
          <a href="${item.pdfLink}" class="pub-btn pub-btn-primary">${this.icons.paper} PDF Paper</a>
          <a href="https://doi.org/${item.doi}" target="_blank" class="pub-btn pub-btn-secondary">${this.icons.externalLink} DOI Link</a>
          <button class="pub-btn pub-btn-secondary" onclick="App.toggleBibTeX(${idx})">Cite BibTeX</button>
          ${item.code !== '#' ? `<a href="${item.code}" target="_blank" class="pub-btn pub-btn-secondary">${this.icons.code} Code</a>` : ''}
          ${item.dataset !== '#' ? `<a href="${item.dataset}" class="pub-btn pub-btn-secondary">${this.icons.database} Dataset</a>` : ''}
        </div>
        
        <!-- BibTeX Drawer -->
        <div class="bibtex-drawer" id="bibtex-${idx}">
          <div class="bibtex-header">
            <span>BibTeX Citation Format</span>
            <button class="copy-btn" onclick="App.copyCitation(${idx})">Copy Clipboard</button>
          </div>
          <div class="bibtex-content" id="bibtex-raw-${idx}">${item.bibtex}</div>
        </div>
      </div>
    `;
  },

  // 6. Open Source Repo Card Template
  renderOpenSourceCard(item, idx) {
    return `
      <div class="glass-panel repo-card reveal-on-scroll reveal-delay-${(idx % 3) + 1}">
        <div class="repo-header">
          <div class="repo-name">${item.name}</div>
          <div class="repo-stars">
            ${this.icons.star}
            <span>${item.stars}</span>
          </div>
        </div>
        <p class="repo-desc">${item.description}</p>
        
        <div class="tag-list" style="margin-bottom: 1.25rem;">
          <span class="tag">pip install</span>
          <span class="tag">${item.license}</span>
        </div>
        
        <button class="pub-btn pub-btn-secondary" onclick="App.toggleRepoCode(${idx})" style="width: fit-content; margin-bottom: 1rem;">
          View Setup & Usage
        </button>
        
        <div class="repo-code-drawer" id="repo-code-${idx}" style="display: none;">
          <h5 style="font-size: 0.75rem; color: var(--accent-cyan); margin-bottom: 0.35rem; font-family: var(--font-mono);">Installation:</h5>
          <pre style="margin-bottom: 1rem;"><code>$ ${item.install}</code></pre>
          <h5 style="font-size: 0.75rem; color: var(--accent-cyan); margin-bottom: 0.35rem; font-family: var(--font-mono);">Python Usage:</h5>
          <pre><code>${item.usage}</code></pre>
        </div>
        
        <div class="repo-meta">
          <div class="repo-lang">
            <span class="lang-dot" style="background-color: ${item.langColor};"></span>
            <span>${item.lang}</span>
          </div>
          <div>Active Development</div>
        </div>
      </div>
    `;
  },

  // 7. Dynamic GitHub contribution graph generator
  generateContributionGraph() {
    const daysOfWeek = 7;
    const weeksOfYear = 53;
    let cells = "";
    
    const date = new Date();
    date.setFullYear(date.getFullYear() - 1); // Start 1 year ago
    
    // Generate dates
    for (let w = 0; w < weeksOfYear; w++) {
      for (let d = 0; d < daysOfWeek; d++) {
        // Increment date
        date.setDate(date.getDate() + 1);
        
        // Random contribution levels (higher green weights for mock contributions)
        let level = 0;
        const rand = Math.random();
        if (rand > 0.85) level = 4;
        else if (rand > 0.7) level = 3;
        else if (rand > 0.5) level = 2;
        else if (rand > 0.25) level = 1;
        
        const commits = level === 0 ? 0 : level * 2 + Math.floor(Math.random() * 2);
        const dateString = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        const tooltip = `${commits} contribution${commits !== 1 ? 's' : ''} on ${dateString}`;
        
        cells += `<div class="contrib-cell level-${level}" data-tooltip="${tooltip}"></div>`;
      }
    }
    return cells;
  },

  // 8. Scientific Dataset Catalog Template
  renderDatasetItem(item, idx) {
    return `
      <div class="glass-panel dataset-item reveal-on-scroll reveal-delay-${(idx % 2) + 1}">
        <div class="dataset-grid">
          <div class="dataset-left">
            <div class="card-category">Scientific Catalog</div>
            <h3>${item.title}</h3>
            <p>${item.overview}</p>
            
            <div class="dataset-meta">
              <div class="detail-meta-item">
                <span class="detail-meta-label">Origin / Source</span>
                <span class="detail-meta-val">${item.source}</span>
              </div>
              <div class="detail-meta-item">
                <span class="detail-meta-label">Footprint Size</span>
                <span class="detail-meta-val">${item.size}</span>
              </div>
              <div class="detail-meta-item">
                <span class="detail-meta-label">Target Outlines</span>
                <span class="detail-meta-val">${item.classes}</span>
              </div>
              <div class="detail-meta-item">
                <span class="detail-meta-label">Data Licensing</span>
                <span class="detail-meta-val" style="font-size: 0.8rem; word-break: break-all;">${item.license}</span>
              </div>
            </div>
          </div>
          
          <div class="dataset-right">
            <div>
              <h4 style="margin-bottom: 0.75rem; font-size: 0.9rem; color: var(--text-secondary); font-family: var(--font-display);">Dataset Statistics</h4>
              <p style="font-size: 0.9rem; line-height: 1.5; margin-bottom: 1.5rem;">${item.preprocessing} <br><strong>Volume Breakdown:</strong> ${item.statistics}</p>
              
              <h4 style="margin-bottom: 0.75rem; font-size: 0.9rem; color: var(--text-secondary); font-family: var(--font-display);">Sample Projections</h4>
              <div class="dataset-samples">
                <div class="sample-img">
                  <svg viewBox="0 0 100 100" style="background: #02040a;">
                    <circle cx="50" cy="50" r="30" fill="none" stroke="rgba(6,182,212,0.3)" stroke-width="1"/>
                    <circle cx="45" cy="48" r="15" fill="none" stroke="rgba(239,68,68,0.5)" stroke-width="1.5"/>
                    <text x="50" y="90" fill="rgba(255,255,255,0.3)" font-size="7" font-family="monospace" text-anchor="middle">S1: Lesion Boundary</text>
                  </svg>
                </div>
                <div class="sample-img">
                  <svg viewBox="0 0 100 100" style="background: #02040a;">
                    <path d="M10 50 Q30 20, 50 50 T90 50" fill="none" stroke="rgba(59,130,246,0.6)" stroke-width="1.5"/>
                    <text x="50" y="90" fill="rgba(255,255,255,0.3)" font-size="7" font-family="monospace" text-anchor="middle">S2: Wind Vector</text>
                  </svg>
                </div>
                <div class="sample-img">
                  <svg viewBox="0 0 100 100" style="background: #02040a;">
                    <rect x="25" y="25" width="50" height="50" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
                    <circle cx="50" cy="50" r="4" fill="#06b6d4"/>
                    <line x1="10" y1="10" x2="90" y2="90" stroke="rgba(255,255,255,0.05)"/>
                    <text x="50" y="90" fill="rgba(255,255,255,0.3)" font-size="7" font-family="monospace" text-anchor="middle">S3: Grid Alignment</text>
                  </svg>
                </div>
              </div>
            </div>
            
            <a href="${item.downloadUrl}" class="btn btn-primary" style="width: 100%;">${this.icons.database} Download Dataset Archive</a>
          </div>
        </div>
      </div>
    `;
  },

  // 9. Experiment Details Template (showing metrics, comparison, logs)
  renderExperimentDetails(item) {
    return `
      <h2 style="font-size: 1.75rem; margin-bottom: 0.5rem;">${item.title}</h2>
      <div style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1.5rem; font-family: var(--font-mono);">Executed on: ${item.date}</div>
      
      <p>${item.summary}</p>
      
      <h3 style="font-size: 1.25rem; margin-top: 2rem; margin-bottom: 0.75rem; font-family: var(--font-display);">Experiment Configuration Parameters</h3>
      <table style="margin-bottom: 2rem;">
        <thead>
          <tr>
            <th>Hyperparameter</th>
            <th>Value / Setting</th>
          </tr>
        </thead>
        <tbody>
          ${Object.entries(item.hyperparameters).map(([key, val]) => `
            <tr>
              <td style="font-weight: 500;">${key}</td>
              <td style="color: var(--accent-cyan); font-family: var(--font-mono);">${val}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
      
      <h3 style="font-size: 1.25rem; margin-bottom: 0.75rem; font-family: var(--font-display);">Performance & Calibration Benchmarks</h3>
      <div id="exp-bench-chart-container" style="max-width: 480px; margin: 1.5rem 0;"></div>
      
      <table>
        <thead>
          <tr>
            <th>Model Variant</th>
            <th>Accuracy / MSE</th>
            <th>ECE Calibration</th>
            <th>OOD Detection</th>
            <th>Latency</th>
          </tr>
        </thead>
        <tbody>
          ${item.comparison.map(c => `
            <tr>
              <td style="font-weight: 500; color: var(--text-primary);">${c.model}</td>
              <td style="font-family: var(--font-mono);">${c.accuracy}</td>
              <td style="font-family: var(--font-mono); color: var(--accent-cyan);">${c.ece}</td>
              <td style="font-family: var(--font-mono);">${c.ood_detection}</td>
              <td style="font-family: var(--font-mono);">${c.latency}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
      
      <h3 style="font-size: 1.25rem; margin-top: 2rem; margin-bottom: 0.5rem; font-family: var(--font-display);">Active Model Training Logs</h3>
      <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 1rem;">Below is the live console capture tracking GPU execution metrics.</p>
      
      <div class="terminal-window">
        <div class="terminal-header">
          <div class="terminal-dots">
            <span class="terminal-dot dot-red"></span>
            <span class="terminal-dot dot-yellow"></span>
            <span class="terminal-dot dot-green"></span>
          </div>
          <div class="terminal-title">bash - compiler_output.log</div>
          <div style="width: 42px;"></div>
        </div>
        <div class="terminal-body" id="terminal-logs">
          <!-- Dynamically filled by live logger -->
        </div>
      </div>
      
      <h3 style="font-size: 1.25rem; margin-top: 2rem; margin-bottom: 0.75rem; font-family: var(--font-display);">Lessons Learned</h3>
      <p style="background: rgba(255,255,255,0.01); border-left: 2px solid var(--accent-cyan); padding-left: 1rem; font-style: italic;">
        ${item.lessons}
      </p>
    `;
  },
  
  // Terminal log simulator
  simulateTerminalLogs(logsArray) {
    const term = document.getElementById("terminal-logs");
    if (!term) return;
    term.innerHTML = "";
    
    let index = 0;
    
    function addLogLine() {
      if (index >= logsArray.length) {
        // Finished logging, append prompt line
        const div = document.createElement("div");
        div.innerHTML = `<span style="color: #58a6ff;">elena@h100-node4:~$</span> <span class="blink-cursor">_</span>`;
        term.appendChild(div);
        term.scrollTop = term.scrollHeight;
        return;
      }
      
      const line = logsArray[index];
      const div = document.createElement("div");
      
      // Syntax highlighting for logs
      if (line.includes("[INFO]")) {
        div.className = "log-info";
      } else if (line.includes("[STATUS]")) {
        div.className = "log-status";
      } else if (line.includes("[METRIC]")) {
        div.className = "log-status";
      } else if (line.includes("[BENCH]")) {
        div.className = "log-info";
      } else {
        div.className = "log-status";
      }
      
      div.textContent = line;
      term.appendChild(div);
      term.scrollTop = term.scrollHeight;
      
      index++;
      // Wait for a random short period to simulate machine logging
      setTimeout(addLogLine, Math.random() * 250 + 150);
    }
    
    addLogLine();
  },

  // 10. Article Preview Card Template
  renderArticleCard(item, idx) {
    return `
      <div class="glass-panel article-card reveal-on-scroll reveal-delay-${(idx % 2) + 1}" onclick="App.showArticleReader(${idx})">
        <div class="card-meta">
          <span>Published on ${item.date}</span>
          <span>&bull;</span>
          <span>${item.readTime}</span>
        </div>
        <h3>${item.title}</h3>
        <p>${item.summary}</p>
        <div class="card-footer" style="margin-top: 1rem;">
          <span>Read Full Article</span>
          ${this.icons.arrowRight}
        </div>
      </div>
    `;
  },

  // 11. Article Reading Mode Template
  renderArticleReader(item) {
    // Markdown-to-HTML parser (simplistic support for headers, code blocks, bullet points, math equations)
    let bodyHTML = item.content;
    
    // Parse headers
    bodyHTML = bodyHTML.replace(/### (.*)/g, "<h3>$1</h3>");
    // Parse code blocks
    bodyHTML = bodyHTML.replace(/\`\`\`python\n([\s\S]*?)\`\`\`/g, "<pre><code class='language-python'>$1</code></pre>");
    // Parse inline code
    bodyHTML = bodyHTML.replace(/\`([\s\S]*?)\`/g, "<code>$1</code>");
    // Parse math equations (block)
    bodyHTML = bodyHTML.replace(/\$\$(.*?)\$\$/g, "<div class='math-block'>$1</div>");
    // Parse math equations (inline)
    bodyHTML = bodyHTML.replace(/\$(.*?)\$/g, "<span style='font-family: Times, serif; font-style: italic;'>$1</span>");
    
    return `
      <div class="article-reader">
        <button class="back-btn" onclick="App.navigate('Articles')">
          ${this.icons.arrowLeft} Back to Technical Articles
        </button>
        
        <article>
          <div class="article-reader-header">
            <h1 class="article-reader-title">${item.title}</h1>
            <div class="article-reader-meta">
              <span>Published on ${item.date}</span>
              <span>&bull;</span>
              <span>${item.readTime}</span>
              <span>&bull;</span>
              <span>Written by Dr. Elena Rostova</span>
            </div>
          </div>
          
          <div class="article-reader-content">
            ${bodyHTML}
          </div>
        </article>
      </div>
    `;
  },

  // 12. Conference Presentation Card Template
  renderPresentationCard(item, idx) {
    return `
      <div class="glass-panel pres-card reveal-on-scroll reveal-delay-${(idx % 2) + 1}">
        <div class="pres-header">
          <!-- Sleek abstract slide visual -->
          <svg viewBox="0 0 300 150" style="background:#090d1a;">
            <rect x="20" y="20" width="260" height="110" rx="6" fill="none" stroke="rgba(255,255,255,0.06)"/>
            <path d="M 40,50 L 100,50 M 40,70 L 160,70 M 40,90 L 120,90" stroke="rgba(255,255,255,0.1)" stroke-width="2"/>
            <circle cx="220" cy="80" r="20" fill="none" stroke="#06b6d4" stroke-width="1"/>
            <line x1="220" y1="40" x2="220" y2="120" stroke="rgba(255,255,255,0.05)" stroke-dasharray="2,2"/>
            <circle cx="220" cy="80" r="4" fill="#3b82f6"/>
          </svg>
          <span class="pres-badge">${item.slideCount}</span>
        </div>
        <div class="pres-meta">
          <span>${item.event}</span>
          <span>&bull;</span>
          <span>${item.date}</span>
        </div>
        <h3 class="pres-title">${item.title}</h3>
        <p class="pres-abstract">${item.abstract}</p>
        <div class="pub-actions" style="margin-top: auto;">
          <a href="${item.pdfUrl}" class="pub-btn pub-btn-primary">${this.icons.paper} View slides (PDF)</a>
          <a href="${item.videoUrl}" class="pub-btn pub-btn-secondary">${this.icons.play} Watch video</a>
        </div>
      </div>
    `;
  },

  // 13. Research Gallery Card Template
  renderGalleryCard(item, idx) {
    return `
      <div class="gallery-card reveal-on-scroll reveal-delay-${(idx % 4) + 1}" onclick="App.openLightbox(${idx})">
        <div class="gallery-thumb">
          ${this.generateCardSVG(item.id)}
        </div>
        <div class="gallery-info">
          <span class="gallery-cat">${item.category}</span>
          <h4 class="gallery-title">${item.title}</h4>
        </div>
      </div>
    `;
  },

  // 14. CV Timeline Template
  renderCVTimeline(cvData) {
    return `
      <div class="cv-header-row reveal-on-scroll">
        <div>
          <h1 style="margin:0;">Curriculum Vitae</h1>
          <p style="margin:0.25rem 0 0 0; font-size:0.95rem;">Curated professional path of Aghil M</p>
        </div>
        <a href="${portfolioData.profile.resumeUrl}" class="btn btn-primary" download>
          ${this.icons.paper} Download CV PDF
        </a>
      </div>
      
      <div class="timeline-layout">
        <!-- EXPERIENCE -->
        <h3 class="timeline-section-title reveal-on-scroll">
          ${this.icons.work} Professional Experience
        </h3>
        ${cvData.experience.map((exp, idx) => `
          <div class="timeline-item reveal-on-scroll reveal-delay-${(idx % 3) + 1}">
            <div class="timeline-meta">
              <span class="timeline-role">${exp.role}</span>
              <span class="timeline-period">${exp.period}</span>
            </div>
            <div class="timeline-institution">${exp.organization}</div>
            <p class="timeline-desc" style="margin-top: 0.5rem;">${exp.details}</p>
          </div>
        `).join("")}
        
        <!-- EDUCATION -->
        <h3 class="timeline-section-title reveal-on-scroll">
          ${this.icons.academic} Academic Background
        </h3>
        ${cvData.education.map((edu, idx) => `
          <div class="timeline-item reveal-on-scroll reveal-delay-${(idx % 3) + 1}">
            <div class="timeline-meta">
              <span class="timeline-degree">${edu.degree}</span>
              <span class="timeline-period">${edu.period}</span>
            </div>
            <div class="timeline-institution">${edu.institution}</div>
            <p class="timeline-desc" style="margin-top: 0.5rem;">${edu.details}</p>
          </div>
        `).join("")}
        
        <!-- CERTIFICATIONS -->
        <h3 class="timeline-section-title reveal-on-scroll">
          ${this.icons.award} Professional Certifications
        </h3>
        ${cvData.awards.map((aw, idx) => `
          <div class="timeline-item reveal-on-scroll reveal-delay-${(idx % 3) + 1}">
            <div class="timeline-meta">
              <span class="timeline-role">${aw.title}</span>
              <span class="timeline-period">${aw.year}</span>
            </div>
            <div class="timeline-institution">${aw.body}</div>
          </div>
        `).join("")}
      </div>
      
      <h2 class="section-title reveal-on-scroll" style="margin-top: 4rem; margin-bottom: 2rem;">Technical Capabilities</h2>
      <div class="skills-container reveal-on-scroll">
        <div class="skills-col">
          <h4>Frameworks & Toolkits</h4>
          <div class="skills-badges">
            ${cvData.skills.frameworks.map(s => `<span class="skill-badge">${s}</span>`).join("")}
          </div>
        </div>
        <div class="skills-col">
          <h4>Languages & Runtimes</h4>
          <div class="skills-badges">
            ${cvData.skills.languages.map(s => `<span class="skill-badge">${s}</span>`).join("")}
          </div>
        </div>
        <div class="skills-col">
          <h4>Scientific Core Areas</h4>
          <div class="skills-badges">
            ${cvData.skills.concepts.map(s => `<span class="skill-badge">${s}</span>`).join("")}
          </div>
        </div>
      </div>

      <h2 class="section-title reveal-on-scroll" style="margin-top: 4rem; margin-bottom: 2rem;">Language Proficiency</h2>
      <div class="skills-container reveal-on-scroll" style="grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1.5rem;">
        ${cvData.languagesList.map(lang => `
          <div class="glass-panel" style="padding: 1.25rem; text-align: center;">
            <h4 style="font-family: var(--font-display); font-size: 1.1rem; margin-bottom: 0.25rem;">${lang.name}</h4>
            <span style="color: var(--accent-cyan); font-family: var(--font-mono); font-size: 0.85rem;">${lang.proficiency}</span>
          </div>
        `).join("")}
      </div>
    `;
  }
};

window.UIComponents = UIComponents;
