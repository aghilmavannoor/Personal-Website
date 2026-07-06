// js/charts.js - Custom Dynamic SVG Generators for Research Visualizations

const ResearchCharts = {
  // 1. Training & Validation Curves (ELBO Loss & Accuracy)
  renderTrainingCurves(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const width = 500;
    const height = 240;
    const padding = { top: 20, right: 30, bottom: 40, left: 55 };
    
    // Generate data points
    const epochs = 120;
    const trainPoints = [];
    const valPoints = [];
    
    for (let e = 1; e <= epochs; e++) {
      // Simulate exponential decay with noise
      const baseLoss = 5 * Math.exp(-e / 30) + 0.2;
      const trainLoss = baseLoss + (Math.random() - 0.5) * 0.05 * Math.exp(-e / 60);
      const valLoss = baseLoss + 0.15 + (Math.random() - 0.5) * 0.08 * Math.exp(-e / 60) + (e > 80 ? (e - 80) * 0.002 : 0); // show slight overfitting later
      
      trainPoints.push({ x: e, y: trainLoss });
      valPoints.push({ x: e, y: valLoss });
    }
    
    // Scale helper
    const xMin = 1, xMax = epochs;
    const yMin = 0, yMax = 5.5;
    
    const getX = (x) => padding.left + ((x - xMin) / (xMax - xMin)) * (width - padding.left - padding.right);
    const getY = (y) => height - padding.bottom - ((y - yMin) / (yMax - yMin)) * (height - padding.top - padding.bottom);
    
    // Build path strings
    let trainPath = `M ${getX(trainPoints[0].x)} ${getY(trainPoints[0].y)}`;
    let valPath = `M ${getX(valPoints[0].x)} ${getY(valPoints[0].y)}`;
    
    for (let i = 1; i < epochs; i++) {
      trainPath += ` L ${getX(trainPoints[i].x)} ${getY(trainPoints[i].y)}`;
      valPath += ` L ${getX(valPoints[i].x)} ${getY(valPoints[i].y)}`;
    }
    
    // Build SVG Grid & Layout
    let svg = `<svg viewBox="0 0 ${width} ${height}" class="research-chart-svg" style="width: 100%; height: auto;">
      <defs>
        <linearGradient id="trainGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#3b82f6" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="valGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="#3b82f6" stop-opacity="0"/>
        </linearGradient>
        <filter id="glow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="#4f46e5" flood-opacity="0.5"/>
        </filter>
        <filter id="glow-cyan" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="#3b82f6" flood-opacity="0.5"/>
        </filter>
      </defs>`;
      
    // Y-Axis grid lines
    const yGridTicks = 6;
    for (let i = 0; i < yGridTicks; i++) {
      const val = (yMax / (yGridTicks - 1)) * i;
      const y = getY(val);
      svg += `<line x1="${padding.left}" y1="${y}" x2="${width - padding.right}" y2="${y}" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>`;
      svg += `<text x="${padding.left - 12}" y="${y + 4}" fill="#6b7280" font-size="9" font-family="monospace" text-anchor="end">${val.toFixed(1)}</text>`;
    }
    
    // X-Axis grid lines
    const xGridTicks = 5;
    for (let i = 0; i < xGridTicks; i++) {
      const val = Math.round((epochs / (xGridTicks - 1)) * i);
      const targetVal = val === 0 ? 1 : val;
      const x = getX(targetVal);
      svg += `<line x1="${x}" y1="${padding.top}" x2="${x}" y2="${height - padding.bottom}" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>`;
      svg += `<text x="${x}" y="${height - padding.bottom + 18}" fill="#6b7280" font-size="9" font-family="monospace" text-anchor="middle">Ep ${targetVal}</text>`;
    }
    
    // Y-Axis label
    svg += `<text x="15" y="${height / 2}" fill="#9ca3af" font-size="9" font-family="sans-serif" text-anchor="middle" transform="rotate(-90 15 ${height / 2})">ELBO Objective / Loss</text>`;
    
    // Shaded areas under curves
    const trainAreaPath = `${trainPath} L ${getX(epochs)} ${getY(0)} L ${getX(1)} ${getY(0)} Z`;
    const valAreaPath = `${valPath} L ${getX(epochs)} ${getY(0)} L ${getX(1)} ${getY(0)} Z`;
    
    svg += `<path d="${trainAreaPath}" fill="url(#trainGrad)"/>`;
    svg += `<path d="${valAreaPath}" fill="url(#valGrad)"/>`;
    
    // Draw curves
    svg += `<path d="${trainPath}" fill="none" stroke="#4f46e5" stroke-width="2" filter="url(#glow)"/>`;
    svg += `<path d="${valPath}" fill="none" stroke="#3b82f6" stroke-width="2" filter="url(#glow-cyan)"/>`;
    
    // Legends
    svg += `
      <g transform="translate(${width - 150}, ${padding.top})">
        <rect x="0" y="0" width="10" height="4" rx="2" fill="#4f46e5"/>
        <text x="16" y="6" fill="#9ca3af" font-size="9" font-family="sans-serif">Training ELBO</text>
        <rect x="0" y="14" width="10" height="4" rx="2" fill="#3b82f6"/>
        <text x="16" y="20" fill="#9ca3af" font-size="9" font-family="sans-serif">Validation Loss</text>
      </g>
    </svg>`;
    
    container.innerHTML = svg;
  },
  
  // 2. Clinical Diagnostic Confusion Matrix
  renderConfusionMatrix(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const size = 320;
    const margin = 50;
    const cellSize = (size - margin * 2) / 3;
    
    const classes = ["Melanoma", "BCC / AK", "Benign"];
    const matrix = [
      [91.8, 5.4, 2.8],
      [4.2, 93.5, 2.3],
      [1.1, 2.4, 96.5]
    ];
    
    let svg = `<svg viewBox="0 0 ${size} ${size}" class="research-chart-svg" style="max-width: ${size}px; width: 100%; height: auto;">`;
    
    // Draw grid cells
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        const val = matrix[row][col];
        const x = margin + col * cellSize;
        const y = margin + row * cellSize;
        
        // Compute colors: diagonal cells should be highly saturated Cyan/Blue, off-diagonal dark/transparent
        const isDiagonal = row === col;
        const opacity = isDiagonal ? 0.15 + (val / 100) * 0.8 : 0.03 + (val / 100) * 0.2;
        const fillColor = isDiagonal ? `rgba(59, 130, 246, ${opacity})` : `rgba(255, 95, 86, ${opacity})`;
        const borderColor = isDiagonal ? `rgba(59, 130, 246, ${0.1 + opacity * 0.4})` : `rgba(255, 255, 255, 0.03)`;
        const textColor = isDiagonal ? '#f3f4f6' : '#9ca3af';
        
        svg += `
          <rect x="${x + 2}" y="${y + 2}" width="${cellSize - 4}" height="${cellSize - 4}" rx="8" 
                fill="${fillColor}" stroke="${borderColor}" stroke-width="1" />
          <text x="${x + cellSize / 2}" y="${y + cellSize / 2 + 5}" fill="${textColor}" 
                font-size="12" font-weight="${isDiagonal ? 'bold' : 'normal'}" font-family="monospace" text-anchor="middle">
            ${val.toFixed(1)}%
          </text>
        `;
      }
    }
    
    // Labels
    for (let i = 0; i < 3; i++) {
      const x = margin + i * cellSize + cellSize / 2;
      const y = margin + i * cellSize + cellSize / 2;
      
      // True labels (Y Axis)
      svg += `<text x="${margin - 10}" y="${y + 4}" fill="#9ca3af" font-size="9" font-family="sans-serif" text-anchor="end">${classes[i]}</text>`;
      // Predicted labels (X Axis)
      svg += `<text x="${x}" y="${margin - 10}" fill="#9ca3af" font-size="9" font-family="sans-serif" text-anchor="middle">${classes[i]}</text>`;
    }
    
    // Axis headers
    svg += `
      <text x="${size / 2}" y="${size - 10}" fill="#f3f4f6" font-size="10" font-weight="600" font-family="sans-serif" text-anchor="middle">Predicted Diagnosis</text>
      <text x="12" y="${size / 2}" fill="#f3f4f6" font-size="10" font-weight="600" font-family="sans-serif" text-anchor="middle" transform="rotate(-90 12 ${size / 2})">True Diagnosis</text>
    `;
    
    svg += `</svg>`;
    container.innerHTML = svg;
  },

  // 3. Model Comparison Bar Chart
  renderModelComparisons(containerId, dataset) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    // Extract labels & values
    const data = dataset || [
      { name: "ResNet-50 Det", value: 41.2, color: "#64748b" },
      { name: "MC Dropout", value: 76.4, color: "#4f46e5" },
      { name: "Bayesian ResNet", value: 92.1, color: "#3b82f6" }
    ];
    
    const width = 450;
    const height = 180;
    const padding = { top: 20, right: 30, bottom: 25, left: 110 };
    const chartWidth = width - padding.left - padding.right;
    
    const maxValue = 100;
    const barHeight = 22;
    const gap = 16;
    
    let svg = `<svg viewBox="0 0 ${width} ${height}" class="research-chart-svg" style="width: 100%; height: auto;">`;
    
    // Grid Lines
    const gridTicks = 5;
    for (let i = 0; i <= gridTicks; i++) {
      const val = (maxValue / gridTicks) * i;
      const x = padding.left + (val / maxValue) * chartWidth;
      svg += `
        <line x1="${x}" y1="${padding.top}" x2="${x}" y2="${height - padding.bottom}" stroke="rgba(255,255,255,0.05)" stroke-width="1" />
        <text x="${x}" y="${height - padding.bottom + 15}" fill="#6b7280" font-size="8" font-family="monospace" text-anchor="middle">${val}%</text>
      `;
    }
    
    // Draw Bars
    data.forEach((item, index) => {
      const y = padding.top + index * (barHeight + gap) + gap / 2;
      const barWidth = (item.value / maxValue) * chartWidth;
      const cleanColor = item.color || "url(#barGrad)";
      
      svg += `
        <text x="${padding.left - 12}" y="${y + barHeight / 2 + 4}" fill="#9ca3af" font-size="10" font-family="sans-serif" text-anchor="end">${item.name}</text>
        
        <!-- Background bar track -->
        <rect x="${padding.left}" y="${y}" width="${chartWidth}" height="${barHeight}" rx="4" fill="rgba(255, 255, 255, 0.02)" />
        
        <!-- Active bar -->
        <rect x="${padding.left}" y="${y}" width="${barWidth}" height="${barHeight}" rx="4" fill="${cleanColor}" />
        
        <text x="${padding.left + barWidth + 8}" y="${y + barHeight / 2 + 4}" fill="#f3f4f6" font-size="9" font-family="monospace">${item.value}%</text>
      `;
    });
    
    svg += `</svg>`;
    container.innerHTML = svg;
  },
  
  // 4. Climate Sea Surface Temperature anomaly forecasting vs Ground Truth
  renderClimateForecastChart(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const width = 500;
    const height = 200;
    const padding = { top: 20, right: 30, bottom: 35, left: 50 };
    
    // Generate wave curves
    const days = 180;
    const pointsObs = [];
    const pointsPINN = [];
    
    for (let d = 0; d < days; d++) {
      const angle = (d / days) * Math.PI * 4;
      const baseTemp = 0.5 * Math.sin(angle) + 0.2 * Math.cos(angle * 2.5);
      
      const obsNoise = (Math.random() - 0.5) * 0.08;
      const pinnNoise = (Math.random() - 0.5) * 0.02 + 0.01 * (d / days); // slightly drift at the end
      
      pointsObs.push({ x: d, y: baseTemp + obsNoise });
      pointsPINN.push({ x: d, y: baseTemp + pinnNoise });
    }
    
    const xMin = 0, xMax = days;
    const yMin = -1.0, yMax = 1.0;
    
    const getX = (x) => padding.left + ((x - xMin) / (xMax - xMin)) * (width - padding.left - padding.right);
    const getY = (y) => height - padding.bottom - ((y - yMin) / (yMax - yMin)) * (height - padding.top - padding.bottom);
    
    let pathObs = `M ${getX(pointsObs[0].x)} ${getY(pointsObs[0].y)}`;
    let pathPINN = `M ${getX(pointsPINN[0].x)} ${getY(pointsPINN[0].y)}`;
    
    for (let i = 1; i < days; i++) {
      pathObs += ` L ${getX(pointsObs[i].x)} ${getY(pointsObs[i].y)}`;
      pathPINN += ` L ${getX(pointsPINN[i].x)} ${getY(pointsPINN[i].y)}`;
    }
    
    let svg = `<svg viewBox="0 0 ${width} ${height}" class="research-chart-svg" style="width: 100%; height: auto;">
      <defs>
        <linearGradient id="pinnGlow" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#4f46e5"/>
          <stop offset="100%" stop-color="#3b82f6"/>
        </linearGradient>
      </defs>`;
      
    // Neutral line (y=0)
    svg += `<line x1="${padding.left}" y1="${getY(0)}" x2="${width - padding.right}" y2="${getY(0)}" stroke="rgba(255,255,255,0.15)" stroke-dasharray="2,2"/>`;
    
    // Y-Axis labels
    const yTicks = [-0.8, -0.4, 0, 0.4, 0.8];
    yTicks.forEach(t => {
      const y = getY(t);
      svg += `
        <line x1="${padding.left}" y1="${y}" x2="${width - padding.right}" y2="${y}" stroke="rgba(255,255,255,0.03)" />
        <text x="${padding.left - 10}" y="${y + 3}" fill="#6b7280" font-size="8" font-family="monospace" text-anchor="end">${t > 0 ? '+' : ''}${t.toFixed(1)}°C</text>
      `;
    });
    
    // X-Axis labels (forecast lead days)
    const xTicks = [0, 30, 60, 90, 120, 150, 180];
    xTicks.forEach(t => {
      const x = getX(t);
      svg += `
        <line x1="${x}" y1="${padding.top}" x2="${x}" y2="${height - padding.bottom}" stroke="rgba(255,255,255,0.03)" />
        <text x="${x}" y="${height - padding.bottom + 15}" fill="#6b7280" font-size="8" font-family="monospace" text-anchor="middle">Day ${t}</text>
      `;
    });
    
    // Curves
    svg += `<path d="${pathObs}" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="1.5" />`;
    svg += `<path d="${pathPINN}" fill="none" stroke="url(#pinnGlow)" stroke-width="2.5" />`;
    
    // Legend
    svg += `
      <g transform="translate(${width - 220}, ${padding.top})">
        <circle cx="5" cy="5" r="4" fill="rgba(255,255,255,0.3)"/>
        <text x="15" y="8" fill="#6b7280" font-size="8" font-family="sans-serif">Observation (NOAA OISST)</text>
        <circle cx="120" cy="5" r="4" fill="#3b82f6"/>
        <text x="130" y="8" fill="#3b82f6" font-size="8" font-family="sans-serif">PINN Sea Temperature</text>
      </g>
    </svg>`;
    
    container.innerHTML = svg;
  }
};

window.ResearchCharts = ResearchCharts;
