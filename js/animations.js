/**
 * Animations & Three.js 3D Network Environment
 */
window.PortfolioAnimations = (function () {
  function initHero3DNetwork() {
    const canvas = document.getElementById('hero-network-canvas');
    if (!canvas || typeof THREE === 'undefined') return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 55;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Network Nodes
    const nodeCount = 65;
    const positions = new Float32Array(nodeCount * 3);
    const velocities = [];

    for (let i = 0; i < nodeCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 90;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 55;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30;
      velocities.push({
        x: (Math.random() - 0.5) * 0.04,
        y: (Math.random() - 0.5) * 0.04,
        z: (Math.random() - 0.5) * 0.02
      });
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 1.4,
      transparent: true,
      opacity: 0.85
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // Space Starfield Particles
    const starCount = 180;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 160;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 100;
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 80 - 20;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({ color: 0xc4b5fd, size: 0.65, transparent: true, opacity: 0.55 });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // 3D Wireframe Cyber Core
    const coreGeo = new THREE.IcosahedronGeometry(14, 1);
    const coreMat = new THREE.MeshBasicMaterial({ color: 0x8b5cf6, wireframe: true, transparent: true, opacity: 0.14 });
    const cyberCore = new THREE.Mesh(coreGeo, coreMat);
    cyberCore.position.set(22, 2, -12);
    scene.add(cyberCore);

    // Connecting Lines
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.22
    });
    const lineGeometry = new THREE.BufferGeometry();
    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lines);

    let mouseX = 0;
    let mouseY = 0;
    window.addEventListener('mousemove', (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 6;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 4;
    });

    function animate() {
      requestAnimationFrame(animate);

      if (!prefersReduced) {
        stars.rotation.y += 0.0004;
        cyberCore.rotation.x += 0.002;
        cyberCore.rotation.y += 0.003;
        const pos = geometry.attributes.position.array;
        const linePositions = [];

        for (let i = 0; i < nodeCount; i++) {
          pos[i * 3] += velocities[i].x;
          pos[i * 3 + 1] += velocities[i].y;
          pos[i * 3 + 2] += velocities[i].z;

          if (Math.abs(pos[i * 3]) > 45) velocities[i].x *= -1;
          if (Math.abs(pos[i * 3 + 1]) > 28) velocities[i].y *= -1;
          if (Math.abs(pos[i * 3 + 2]) > 15) velocities[i].z *= -1;

          for (let j = i + 1; j < nodeCount; j++) {
            const dx = pos[i * 3] - pos[j * 3];
            const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
            const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
            const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
            if (dist < 18) {
              linePositions.push(
                pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2],
                pos[j * 3], pos[j * 3 + 1], pos[j * 3 + 2]
              );
            }
          }
        }

        geometry.attributes.position.needsUpdate = true;
        lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
      }

      camera.position.x += (mouseX - camera.position.x) * 0.04;
      camera.position.y += (-mouseY - camera.position.y) * 0.04;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    }

    animate();

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }

  function initGSAPReveals() {
    if (typeof gsap === 'undefined') return;
    gsap.from('.reveal-el', {
      y: 28,
      opacity: 0,
      duration: 0.85,
      stagger: 0.12,
      ease: 'power3.out',
      clearProps: 'transform'
    });
  }

  function initParallax() {
    const els = document.querySelectorAll('.parallax-el');
    if (!els.length) return;

    window.addEventListener('mousemove', (e) => {
      const cx = e.clientX - window.innerWidth / 2;
      const cy = e.clientY - window.innerHeight / 2;
      els.forEach((el) => {
        const depth = parseFloat(el.dataset.depth || 0.04);
        el.style.transform = `translate3d(${cx * depth}px, ${cy * depth}px, 0)`;
      });
    });
  }

  function init() {
    initHero3DNetwork();
    initGSAPReveals();
    initParallax();
  }

  return { init };
})();
