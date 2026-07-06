// js/neural-network.js - 3D Rotating Neural Network Visualization

function initNeuralNetwork() {
  const canvas = document.getElementById('neural-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let nodes = [];
  let connections = [];
  let signals = [];
  
  // 3D Projection parameters
  const fov = 400;
  let angleX = 0.002;
  let angleY = 0.003;
  let targetAngleX = 0.002;
  let targetAngleY = 0.003;
  
  // Mouse interaction state
  let mouse = { x: 0, y: 0, active: false };

  // Resize handler
  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = rect.width || 450;
    height = rect.height || 480;
    canvas.width = width;
    canvas.height = height;
  }
  
  window.addEventListener('resize', resize);
  resize();

  // Initialize nodes in a layered neural network structure
  // Input: 5, Hidden1: 7, Hidden2: 6, Output: 4
  const layers = [5, 7, 7, 4];
  const layerWidth = 140; // horizontal spacing between layers
  
  let nodeIndex = 0;
  for (let l = 0; l < layers.length; l++) {
    const numNodes = layers[l];
    const x = (l - (layers.length - 1) / 2) * layerWidth;
    
    for (let i = 0; i < numNodes; i++) {
      const y = (i - (numNodes - 1) / 2) * 55;
      // Add random spread in Z direction for 3D feel
      const z = (Math.random() - 0.5) * 120;
      
      nodes.push({
        id: nodeIndex++,
        layer: l,
        // Base coordinates in 3D space
        x: x + (Math.random() - 0.5) * 15,
        y: y + (Math.random() - 0.5) * 15,
        z: z,
        // Current coordinates after rotation
        rx: 0, ry: 0, rz: 0,
        // Screen project coordinates
        sx: 0, sy: 0,
        size: Math.random() * 3 + 3,
        pulse: Math.random() * Math.PI
      });
    }
  }

  // Connect consecutive layers
  for (let i = 0; i < nodes.length; i++) {
    const n1 = nodes[i];
    for (let j = 0; j < nodes.length; j++) {
      const n2 = nodes[j];
      if (n2.layer === n1.layer + 1) {
        // Probability of connection to keep it looking clean but detailed
        if (Math.random() < 0.65) {
          connections.push({ from: n1, to: n2, weight: Math.random() });
        }
      }
    }
  }

  // Handle mouse movements over parent container
  canvas.parentElement.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left - width / 2;
    mouse.y = e.clientY - rect.top - height / 2;
    mouse.active = true;
    
    // Tilt the network slightly towards the mouse
    targetAngleY = mouse.x * 0.00002;
    targetAngleX = -mouse.y * 0.00002;
  });

  canvas.parentElement.addEventListener('mouseleave', () => {
    mouse.active = false;
    targetAngleX = 0.001;
    targetAngleY = 0.002;
  });

  // Helper: Rotate point in 3D space
  function rotate3D(point, pitch, yaw) {
    // Pitch (around X axis)
    let y1 = point.y * Math.cos(pitch) - point.z * Math.sin(pitch);
    let z1 = point.y * Math.sin(pitch) + point.z * Math.cos(pitch);
    
    // Yaw (around Y axis)
    let x2 = point.x * Math.cos(yaw) - z1 * Math.sin(yaw);
    let z2 = point.x * Math.sin(yaw) + z1 * Math.cos(yaw);
    
    point.rx = x2;
    point.ry = y1;
    point.rz = z2;
  }

  // Animation Loop
  function animate() {
    ctx.clearRect(0, 0, width, height);
    
    // Smooth angle interpolation
    angleX += (targetAngleX - angleX) * 0.05;
    angleY += (targetAngleY - angleY) * 0.05;

    // Apply incremental base rotation
    const baseRotationX = 0.002;
    const baseRotationY = 0.003;
    
    // Project and rotate all nodes
    nodes.forEach(node => {
      // Apply base drift + interactive tilt
      rotate3D(node, angleX + baseRotationX, angleY + baseRotationY);
      
      // Update base coordinates slightly so it has a breathing effect
      node.pulse += 0.015;
      const breathe = Math.sin(node.pulse) * 0.2;
      node.y += breathe;
      
      // Calculate 3D perspective projection
      const scale = fov / (fov + node.rz);
      node.sx = width / 2 + node.rx * scale;
      node.sy = height / 2 + node.ry * scale;
    });

    // Spawn signals dynamically along connections
    if (Math.random() < 0.12 && connections.length > 0) {
      const conn = connections[Math.floor(Math.random() * connections.length)];
      signals.push({
        conn: conn,
        progress: 0,
        speed: Math.random() * 0.01 + 0.015
      });
    }

    // Draw connection lines
    ctx.lineWidth = 1;
    connections.forEach(conn => {
      const fromNode = conn.from;
      const toNode = conn.to;
      
      // Line visibility based on depth (Z values)
      const avgZ = (fromNode.rz + toNode.rz) / 2;
      let alpha = (fov - avgZ) / (fov * 2);
      alpha = Math.max(0.02, Math.min(0.28, alpha));
      
      const grad = ctx.createLinearGradient(fromNode.sx, fromNode.sy, toNode.sx, toNode.sy);
      grad.addColorStop(0, `rgba(79, 70, 229, ${alpha})`); // Indigo to Royal Blue glow
      grad.addColorStop(1, `rgba(59, 130, 246, ${alpha})`);
      
      ctx.strokeStyle = grad;
      ctx.beginPath();
      ctx.moveTo(fromNode.sx, fromNode.sy);
      ctx.lineTo(toNode.sx, toNode.sy);
      ctx.stroke();
    });

    // Draw active signals
    signals.forEach((sig, idx) => {
      sig.progress += sig.speed;
      if (sig.progress >= 1) {
        // Remove signal when arrived
        signals.splice(idx, 1);
        return;
      }
      
      const fromNode = sig.conn.from;
      const toNode = sig.conn.to;
      
      // Interpolate position
      const x = fromNode.sx + (toNode.sx - fromNode.sx) * sig.progress;
      const y = fromNode.sy + (toNode.sy - fromNode.sy) * sig.progress;
      
      const avgZ = fromNode.rz + (toNode.rz - fromNode.rz) * sig.progress;
      const scale = fov / (fov + avgZ);
      const signalSize = Math.max(1.5, 3 * scale);
      
      // Glow effect for active signal
      ctx.shadowBlur = 8;
      ctx.shadowColor = '#3b82f6';
      ctx.fillStyle = '#3b82f6';
      ctx.beginPath();
      ctx.arc(x, y, signalSize, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0; // reset
    });

    // Draw nodes
    nodes.forEach(node => {
      const scale = fov / (fov + node.rz);
      const size = Math.max(1, node.size * scale);
      
      // Node opacity based on depth
      let alpha = (fov - node.rz) / fov;
      alpha = Math.max(0.2, Math.min(1.0, alpha));
      
      // Highlight the output nodes in Cyan, input nodes in Blue
      let nodeColor;
      if (node.layer === 0) {
        nodeColor = `rgba(79, 70, 229, ${alpha})`; // Indigo
      } else if (node.layer === layers.length - 1) {
        nodeColor = `rgba(59, 130, 246, ${alpha})`; // Royal Blue
      } else {
        nodeColor = `rgba(148, 163, 184, ${alpha * 0.7})`; // Slate hidden nodes
      }
      
      // Draw halo for outer layer nodes
      if (node.layer === 0 || node.layer === layers.length - 1) {
        ctx.fillStyle = node.layer === 0 ? 'rgba(79, 70, 229, 0.04)' : 'rgba(59, 130, 246, 0.04)';
        ctx.beginPath();
        ctx.arc(node.sx, node.sy, size * 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
      
      ctx.fillStyle = nodeColor;
      ctx.beginPath();
      ctx.arc(node.sx, node.sy, size, 0, Math.PI * 2);
      ctx.fill();
      
      // Subtle node border
      ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.15})`;
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.arc(node.sx, node.sy, size + 1, 0, Math.PI * 2);
      ctx.stroke();
    });
    
    requestAnimationFrame(animate);
  }
  
  animate();
}

// Export initialization globally
window.initNeuralNetwork = initNeuralNetwork;
